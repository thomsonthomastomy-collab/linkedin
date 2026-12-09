const api="https://antibakery.vercel.app/api/posts"
const container = document.getElementById("postsContainer");
fetch (api)
.then(response=>response.json())
.then(data=>{
  data.forEach(data => {
    const card=document.createElement("div")
    card.className="feed-post"

    const avatar=document.createElement("img")
   avatar.src=data.user.avatar
    avatar.width = 48;
    

    const name=document.createElement("h3")
    name.textContent=data.user.name

    const bio =document.createElement("p")
    bio.textContent=data.user.bio

    const text=document.createElement("p")
    text.textContent=data.content

    card.append(avatar, name,bio, text);
    container.append(card);

    const postimage=document.createElement("img")
    postimage.className="post-image"
    postimage.src=data.image
    card.append(postimage)

    const likes=document.createElement("p")
    likes.textContent=data.likes

    const comments=document.createElement("p")
    comments.textContent=data.comments

    const reposts=document.createElement("p")
    reposts.textContent=data.reposts
    card.append(likes,comments,reposts)



  });
})
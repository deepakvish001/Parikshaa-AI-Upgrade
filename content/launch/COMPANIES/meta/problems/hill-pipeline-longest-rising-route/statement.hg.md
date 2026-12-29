`n` tanks binary tree ki tarah jude hain, root `1`. Har tank ki height `h` hai; child ka number hamesha parent se bada hota hai. **Gentle route par zyada se zyada kitne tank ho sakte hain, ye batao.**

- **Route** pipes par ek tank se doosre tak chalna hai, bina kisi tank par dobara gaye.
- Wo **gentle** tab hai jab **har kadam aise tank par jaaye jiski height kam se kam `1` aur zyada se zyada `d` badi ho**.
- Route pehle root ki taraf aur phir root se door ja sakta hai, ya dono me se sirf ek kare; bas heights badhti rehni chahiye.
- Ek tank ka route gentle hai.

Function `longestRoute(n, d, height, left, right)` likho (Python aur C me: `longest_route`). Child na ho to `0` hai.

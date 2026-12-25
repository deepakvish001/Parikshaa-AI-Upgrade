Ek pahadi gaon me `n` paani ke tanks pipes se binary tree ki shakal me jude hain. Tank `1` root hai. Har tank ki ek height `h` hai, aur zyada se zyada ek left child aur ek right child. Child ka number hamesha parent se bada hota hai.

Inspector ek **route** chunta hai: pipes par ek tank se doosre tank tak chalna, bina kisi tank par dobara gaye. Route **gentle** tab hai jab **har kadam upar jaaye**, kam se kam `1` aur zyada se zyada `d`. Route kisi tank se parent ki taraf ja kar phir neeche ja sakta hai, ya sirf ek taraf. Ek tank ka route gentle hai.

**Gentle route par zyada se zyada kitne tank ho sakte hain, ye batao.**

Function `longestRoute(n, d, height, left, right)` likho (Python aur C me: `longest_route`). Child na ho to `0` hai.

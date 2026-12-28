Ritu ke paas `k` ring-toss stalls ki line mein `T` rounds ke tokens hain. Har stall apni chhupi hui chance se inaam deta hai. Har stall ke liye wo ek **belief** rakhti hai jo do poore numbers se bani hai: wahan har jeet par $a$ 1 se badhta hai, wahan har haar par $b$ 1 se badhta hai. Ye diye gaye numbers se shuru hote hain, jo kam se kam 1 hain.

**Ek round.** Har stall ko apni belief se ek random number milta hai, uska **draw**. Wo sabse bade draw wale stall par khelti hai. Do draw barabar hon to **sabse chhote number** wala stall jeetta hai. Phir sirf usi stall ka $a$ ya $b$ badalta hai jahan wo kheli.

**Draw kaise banta hai.** Belief $(a, b)$ wala stall list `u` ke agle $a + b - 1$ numbers leta hai aur uska draw unmein **$a$-th sabse chhota** hai. Ye theek is belief curve ke hisaab se hota hai

$$p(x) \propto x^{a-1} (1 - x)^{b-1}, \quad 0 < x < 1$$

jahan $x$ us stall par jeetne ki ek mumkin chance hai.

**`u` ka kharch.** Koi number do baar use nahi hota. Har round mein pehle stall 1 apne numbers leta hai, phir stall 2, aur aise hi stall `k` tak; agla round wahin se aage badhta hai. List mein theek utne numbers hain jitne `T` rounds ko chahiye.

**Khel ka nateeja** round `t` mein stall `i` par `win[t, i]` hai: inaam ke liye 1, warna 0. Us row ki baaki values wo hain jo usne nahi dekhi; unse koi belief nahi badalni chahiye.

**`play_by_belief(a, b, win, u)` likho.** `a` aur `b` length `k` ke integer arrays hain, `win` ka shape `(T, k)` hai, `u` 1-D float array hai. Har round ke stall ka array return karo, **0 se gin kar**, aur har stall ki aakhri average belief $a / (a + b)$ ka array. Inputs ko mat badalna. Function ke aas paas ka program stalls mein 1 jodta hai aur print karta hai.

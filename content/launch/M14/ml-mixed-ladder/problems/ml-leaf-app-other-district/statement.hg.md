Leaf-disease model aise district mein use ho raha hai jahan bimariyon ke rates alag hain. Bina label wale patton se naye rates estimate karo, phir har patte ke liye sabse sasta spray chuno.

**`move_app(chance, old, cost, rounds)` likho.** `chance` `(n, k)`: model ke chances, ghar wale district ke liye sahi, jahan bimari $j$ ka share $o_j$ tha. `old` `(k,)`, `cost` `(q, k)`: `cost[s][j]` bimari `j` par spray `s` ka nuksaan. Har bimari dono district mein same dikhti hai; sirf rate badla hai.

Kisi bhi rates $r$ ke liye patte ke chances **correct** ho sakte hain taaki wo rates $r$ wale district ke liye sahi hon: kaise, ye tum nikaalo.

- Pehla guess: `old`.
- `rounds` mein se har round: har patte ko abhi ke guess ke liye correct karo; bimari $j$ ka naya guess saare `n` patton par uske corrected chance ka mean.

Phir final rates ke liye ek baar aur correct karo, aur har patte ko **sabse chhote expected loss** wala spray do (`0.000000001` se kam farak barabar; sabse chhota spray number).

**Final rates, `n` sprays aur chune sprays ka total expected loss return karo.**

`chance` ki row ka jod 1 se thoda upar-neeche ho sakta hai; corrected chances ka jod hamesha 1. Inputs ko mat badalna.

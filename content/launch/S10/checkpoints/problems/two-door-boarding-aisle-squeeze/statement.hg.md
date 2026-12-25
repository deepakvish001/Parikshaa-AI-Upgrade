Time bachane ke liye gate aircraft ko **dono doors** se board karata hai. Aisle ek line hai: front door position `0` par hai, row `r` position `r` par, aur rear door position `N + 1` par.

`m` passengers me se har ek ka ek door `F` (front) ya `B` (rear), ek entry time `t` aur ek row `a` hai. Wo second `t` par apne door se andar aata hai aur apni row ki taraf theek ek row per second ki speed se bina ruke chalta hai. Row `a` par pahunchte hi wo seat me ghus jaata hai aur aisle chhod deta hai. Aisle me do log saath aa sakte hain, isliye koi kabhi slow nahi hota.

Front door wala ek passenger aur rear door wala ek passenger **ek dusre ke paas se nikalte hain** agar kisi instant par dono aisle me ek hi position par hon. Ye instant poora second hona zaroori nahi, aur har walk ka pehla aur aakhri instant bhi gina jaata hai.

**Aise pairs gino jo ek dusre ke paas se nikalte hain.** Ek hi door se do passengers ek hi second par nahi aate.

Function `aislePairs(N, doors, times, rows)` likho (Python aur C me: `aisle_pairs`).

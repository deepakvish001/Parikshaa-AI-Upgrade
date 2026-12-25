Kavita ke drip network me `n` junctions hain jo `n - 1` pipes se jude hain, isliye kisi bhi do junctions ke beech theek ek raasta hai. Do junctions ki **distance** us raaste ki pipes ki ginti hai.

Kisi bhi junction par ek chhota pump lagaya ja sakta hai. Junction `w` par **reach** `r` wala pump `w` se **zyada se zyada `r`** door ke har junction ko paani deta hai. Shuru me koi pump nahi hai. Tumhe `q` events sambhaalne hain:

- `1 w r`: ab `w` wale pump ki reach `r` hai. `w` par pump nahi tha to lagao. Tha to sirf nayi reach ginti hai.
- `2 w`: `w` ka pump hatao. Pump na ho to kuch nahi hota.
- `3 u`: **gino ki kitne pumps junction `u` ko paani dete hain.**

Function `reaching_pumps(n, u, v, type, x, r)` (C++, Java aur JavaScript me: `reachingPumps`) likho. Pipe `i` junctions `u[i]` aur `v[i]` ko jodti hai. Event `j` hai `type[j]`, junction `x[j]` par, reach `r[j]` ke saath (type 2 aur 3 me 0). Type 3 events ke jawab order me lautao. C me unhe `out` me likho aur unki ginti lautao.

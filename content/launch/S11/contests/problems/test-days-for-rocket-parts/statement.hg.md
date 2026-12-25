Launch se pehle rocket ke `n` parts me se har ek ka test din `1..K` me se theek ek din hona hai. Ek hi din kai parts test ho sakte hain. Part `i` ko din `d` par test karne ka kharcha `cost[i][d]` hai.

`a` **order rules** hain. Rule `x y g` ka matlab hai ki part `y` ka test part `x` ke **kam se kam `g` din baad** hona chahiye: `day_y - day_x ≥ g`.

`s` **shared teams** bhi hain. Share `u v w` ka matlab hai ki ek hi team parts `u` aur `v` dono test karti hai. Ye kharche me `w · |day_u - day_v|` jodta hai, kyunki team dono tests ke beech rukti hai.

**Har order rule maanne wale plan ka sabse chhota kul kharcha nikaalo.** Agar koi plan saare rules nahi maan sakta, to jawab `-1` hai.

Function `cheapestPlan(n, K, cost, rules, shares)` likho (Python aur C me: `cheapest_plan`) jo ye jawab lautaye. `cost` me part `i` ki row uske din `1, 2, ..., K` ke kharche isi kram me rakhti hai, aur rules aur shares me part numbers `1` se hain.

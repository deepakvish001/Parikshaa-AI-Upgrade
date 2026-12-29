`n` parts me se har ek ka test din `1..K` me se theek ek din hona hai; ek hi din kai parts test ho sakte hain. Part `i` ko din `d` par test karne ka kharcha `cost[i][d]` hai.

`a` **order rules** hain: `x y g` matlab part `y` ka test part `x` ke **kam se kam `g` din baad** ho: `day_y - day_x ≥ g`.

`s` **shared teams** hain: share `u v w` kharche me `w · |day_u - day_v|` jodta hai.

**Har order rule maanne wale plan ka sabse chhota kul kharcha nikaalo.** Agar koi plan saare rules nahi maan sakta, to jawab `-1` hai.

Function `cheapestPlan(n, K, cost, rules, shares)` likho (Python aur C me: `cheapest_plan`) jo ye jawab lautaye. `cost` me part `i` ki row uske din `1, 2, ..., K` ke kharche isi kram me rakhti hai, aur rules aur shares me part numbers `1` se hain.

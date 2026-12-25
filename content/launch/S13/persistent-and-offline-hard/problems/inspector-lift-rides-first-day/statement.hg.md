Ek mine me `n` caves hain, number `1` se `n` tak, aur day `0` par koi tunnel nahi hai. Day `1` se `m` tak har day `d` par caves `u[d]` aur `v[d]` ke beech ek nayi tunnel khulti hai. Tunnel dono directions me chalti hai aur kabhi band nahi hoti.

Ek inspector ko trip `(l, r, k)` milti hai: use caves `l, l+1, l+2, ..., r` theek isi order me dekhne hain. Ek cave se agle cave tak wo zameen ke neeche free me chal kar jaati hai agar khuli tunnels un dono ko jodti hain, seedhe ya kisi bhi doosre caves se hokar. Agar nahi, to use upar surface par jaakar phir neeche aana padta hai: iska kharcha ek **lift ride** hai. Poori trip me wo zyada se zyada `k` lift rides le sakti hai.

**`q` trips me se har ek ke liye `0` se `m` tak ka wo pehla day batao jab trip possible hai.** Poori trip ek hi day par hoti hai, us day ki tunnel khulne ke baad. Agar trip day `m` par bhi possible nahi hai, to jawab `-1` hai.

Function `firstDays(n, tunnels, trips)` likho (Python aur C me: `first_days`) jo saare jawab order me lautaye.

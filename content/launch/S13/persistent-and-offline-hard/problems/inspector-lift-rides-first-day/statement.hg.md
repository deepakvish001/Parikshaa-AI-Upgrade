**`q` trips `(l, r, k)` me se har ek ke liye `0` se `m` tak ka wo pehla din batao jab trip ho sake, ya `-1`.** Mine me `n` caves hain aur din `0` par koi tunnel nahi. Har din `d`, `1` se `m`, `u[d]` aur `v[d]` ke beech two-way tunnel khulti hai, kabhi band nahi hoti.

Trip caves `l, l+1, l+2, ..., r` theek isi order me dekhti hai. Agle cave jaana free hai agar khuli tunnels dono ko jodti hain, seedhe ya doosre caves se. Warna ek **lift ride** lagti hai. Poori trip me zyada se zyada `k` rides.

Trip ek hi din hoti hai, us din ki tunnel khulne ke baad.

`firstDays(n, tunnels, trips)` likho (Python aur C me: `first_days`) jo order me jawab lautaye.

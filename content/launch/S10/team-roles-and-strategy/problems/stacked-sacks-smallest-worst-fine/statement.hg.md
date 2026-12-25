Trading team ke godown me bori ke `n` lots hain aur ek taraazu. Lot `i` ko `d[i]` minute chahiye aur uska cut-off `c[i]` hai. Agar uski weighing minute `F` par khatam ho, to jurmana `w[i] · max(0, F − c[i])` rupaye hai.

Kuch lots doosron ke upar rakhe hain. `m` niyamon me se har `u v` kehta hai ki lot `u`, lot `v` ke upar hai, isliye `u` ko lot `v` shuru hone se **pehle poora** weigh karna zaroori hai. Har niyam me `u < v` hai.

Taraazu minute `0` se shuru hota hai, ek time par ek lot bina ruke leta hai, aur har lot weigh hona hai. Order team chunti hai.

**Sabse bade ek jurmane ko jitna ho sake chhota karo, aur wo value batao.**

Function `leastWorstFine(d, c, w, rules)` likho (Python aur C me: `least_worst_fine`) jo ye lautaye. `rules` me `(u, v)` pairs hain jahan lots `0` se gine jaate hain; C me ye arrays `u` aur `v` me aate hain.

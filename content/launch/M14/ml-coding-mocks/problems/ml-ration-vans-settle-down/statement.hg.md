`n` gharon ko `k` groups (ration vans) mein baanto, diye hue starting points se shuru karke.

**`settle_vans(houses, starts, limit)` likho.** `houses` `(n, d)`, `starts` `(k, d)`, dono floats. Ek round:

1. **Chuno.** Har ghar sabse chhoti squared doori $\|x - c\|^2$ wali van chunta hai. Sabse chhoti se $10^{-7}$ tak upar wali vans barabar paas hain; sabse chhota van number lo.
2. **Check.** Pehla round na ho aur har ghar ne pichhle round wali hi van chuni ho, to ruko. Ye round gina jaata hai, par vans isme nahi hiltin.
3. **Hilao.** Har van apne gharon ke mean par jaati hai. Jise kisi ne na chuna wo wahin rehti hai.

`limit` rounds poore hon to bhi ruko.

**Chaar cheezein return karo:** har ghar ka aakhri round mein chuna van number; vans ki final jagah `(k, d)`; rounds ki ginti; aur **spread**: har ghar ki chuni van ki **final** jagah tak squared doori ka average. Inputs ko mat badalna.

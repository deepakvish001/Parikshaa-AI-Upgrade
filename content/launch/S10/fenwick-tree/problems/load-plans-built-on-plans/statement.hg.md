Gharon ke load ke kisi bhi purane version par range sum batao.

- Plan `0` aaj ka load hai: ghar `i` ko `load[i]` units chahiye.
- Phir `m` naye plans `1..m` bante hain. Plan `k` kisi **pehle wale plan `p` ki copy** hai jisme ek ghar `h` ka load `x` kar diya gaya.
- Pehla plan waisa hi rehta hai, aur ek plan se kai copies ban sakti hain.

Phir `q` sawaal `v l r` hain: **plan `v` me gharon `l..r` ka total load kya hai?**

Function `planTotals(n, load, changes, asks)` likho (Python aur C me: `plan_totals`) jo jawab kram me lautaye.

Ek bowler har ball par $p$ chance se wicket leti hai ($0 < p \le 1$), aur koi ball doosri ka chance nahi badalti. Wo apne pehle wicket tak ball daalti rehti hai. $K$ us ball ka number hai: agar pehli hi ball par wicket mile to 1.

Chaar cheezein poochi gayi hain:

- $P(K = k)$: pehla wicket theek ball $k$ par girta hai.
- $P(K > k)$: pehli $k$ balls par koi wicket nahi milta.
- $K$ ka mean: balls ki average ginti, wicket wali ball shaamil.
- Ek chance $q$ ke liye: **sabse kam balls** $n \ge 1$ jinke baad kam se kam $q$ chance se wicket mil chuka ho. Floats bilkul exact nahi hote, isliye zyada se zyada $10^{-12}$ ki kami bhi chalegi:

$$P(K \le n) \ge q - 10^{-12}$$

**`wicket_waits(p, k, q)` likho.** `p` float hai, `k` ball numbers ka 1-D integer array (1 se shuru), `q` 1-D float array. Chaar cheezein isi kram mein return karo: $P(K = k_i)$ ka array, $P(K > k_i)$ ka array, mean, aur `q` ki har jagah ke liye sabse kam balls ka integer array. Inputs ko mat badalna.

`p` bahut chhota ho sakta hai, isliye sabse kam balls kai lakh ho sakti hain. `p` 1 bhi ho sakta hai: har ball par wicket.

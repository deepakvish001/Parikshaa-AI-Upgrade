Labelled garmi ki cans se **sardi ki nayi cans mein har doodh ki kism ka share, aur har can ki kism** nikaalo.

**`read_new_season(rows, kind, later, k)` likho.** `rows` `(n, d)` floats, `kind` 1 se `k` whole numbers, `later` `(m, d)`. Kinds 1 se `k` ke `k` shares (koi negative nahi, jod 1, 0.01 tak) aur 1 se `k` tak ke `m` whole numbers return karo. Cases independent. Koi bhi method chalega.

Data ke baare mein:

- Kism sardi mein garmi jaisi hi readings aur failaav deti hai, par kismein overlap karti hain: kai cans do-teen kism ki ho sakti hain.
- Har kism ka apna failaav aur meters ke saath-saath chalne ka apna tareeka.
- Garmi mein ek kism lagbhag aadhi ya zyada thi, sabse rare aksar kuch dozen. Sardi mein mix alag; garmi ki koi kism poori tarah gayab bhi ho sakti hai.
- Meter kharaab ho kar hamesha ek number dikha sakta hai.

Asli kism $c_i$, tumhari $\hat{c}_i$, asli share $q_j$, tumhara $\hat{q}_j$ ho to:

$$\text{right} = \frac{100}{m}\sum_{i=1}^{m}[\hat{c}_i = c_i] \qquad \text{miss} = \frac{100}{2}\sum_{j=1}^{k}|\hat{q}_j - q_j|$$

$[\ldots]$ sahi ho to 1, warna 0 hota hai. Mean `right` pehli bar se **kam na** ho aur mean `miss` doosri se **zyada na** ho to accept; dono file ki pehli line mein: badi files ke liye 74 aur 5, zyadatar chhoti ke liye 74 aur 5 se 9; sabse chhoti kam maangti hain.

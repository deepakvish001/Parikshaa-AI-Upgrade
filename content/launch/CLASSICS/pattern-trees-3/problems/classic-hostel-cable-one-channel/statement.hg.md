Har room pair ke liye batao ki unke raaste ki kitni kam cables badalni padengi taaki sab ek channel par ho jaayein. `n` rooms `n - 1` cables se jude hain, to kisi bhi do rooms ke beech theek ek raasta hai. Har cable `1` se `40` tak ke ek **channel** par hai.

`u` aur `v` ke beech call ke liye, `u` se `v` tak ke raaste ki saari cables **ek hi channel** par honi chahiye. Un me se kisi bhi cable ko kisi bhi channel par reset kar sakte ho.

**Har pair `u v` ke liye batao ki kam se kam kitni cables reset karni padengi.** Pairs sirf sawaal hain: koi cable sach me nahi badalti, to har pair diye gaye channels se hi shuru hota hai.

Function `fewestChanges(n, cables, queries)` likho (Python aur C me: `fewest_changes`). Har cable `(a, b, c)` hai: wo room `a` aur `b` ko jodti hai aur channel `c` par hai. Jawab queries ke order me lautao.

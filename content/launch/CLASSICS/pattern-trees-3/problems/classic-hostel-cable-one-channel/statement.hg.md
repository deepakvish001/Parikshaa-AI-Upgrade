Ek hostel me `n` rooms hain. Wo `n - 1` network cables se jude hain, to kisi bhi do rooms ke beech cables ke raaste theek ek hi hai. Har cable ek **channel** par set hai, jo `1` se `40` tak ka number hai.

Room `u` aur `v` ke beech video call ke liye, `u` se `v` tak ke raaste ki saari cables **ek hi channel** par honi chahiye. Warden un me se kisi bhi cable ko kisi bhi channel par reset kar sakta hai.

**Har pair `u v` ke liye batao ki kam se kam kitni cables reset karni padengi.** Pairs sirf sawaal hain: koi cable sach me nahi badalti, to har pair diye gaye channels se hi shuru hota hai.

Function `fewestChanges(n, cables, queries)` likho (Python aur C me: `fewest_changes`). Har cable `(a, b, c)` hai: wo room `a` aur `b` ko jodti hai aur channel `c` par hai. Jawab queries ke order me lautao.

Ek pahadi ilake me `n` gaon `n - 1` sadkon se jude hain, aur kisi bhi do gaon ke beech theek ek raasta hai. Sadkein gaon `1` se bataayi gayi hain: har doosre gaon `v` se ek sadak uske **upar wale gaon** `parent[v]` tak jaati hai, jo gaon `1` ke ek kadam paas hai.

Zila signpost lagwa raha hai. Ek query ek pair `(u, t)` hai: ek musafir gaon `u` me khada hai aur gaon `t` jaana chahta hai. **Har query ke liye batao ki `u` se `t` ki taraf nikalne par musafir sabse pehle kis gaon me pahunchta hai.** Agar `u` aur `t` ek hi gaon hain to jawab `u` hai.

Function `nextVillages(n, parent, queries)` likho (Python aur C me: `next_villages`) jo har query ke liye ek gaon lautaye.

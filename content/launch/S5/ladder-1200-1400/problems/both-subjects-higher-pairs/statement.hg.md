Tumhe `n` students ke maths marks `m[i]` aur science marks `s[i]` diye hain. **Students ke aise pairs `(A, B)` ki ginti print karo jisme `B`, `A` ko haraata hai.**

`B`, `A` ko tab **haraata** hai jab `B` ke marks **dono** subjects me `A` se **strictly zyada** hon: `m[B] > m[A]` aur `s[B] > s[A]`. Kisi subject me barabar marks nahi gine jaate.

Jaise marks `(50, 60)`, `(60, 80)` aur `(70, 40)` me sirf `(60, 80)`, `(50, 60)` ko haraata hai. `(70, 40)` science me neeche hai, isliye kisi ko nahi haraata. Jawab 1 hai.

`higherPairs(marks)` function likho (Python aur C me: `higher_pairs`). 70000 students ho sakte hain, isliye har joda check karna, yaani lagbhag 4.9 billion ordered pairs, bahut slow hai. Jawab lagbhag `2.4 · 10^9` ho sakta hai, jo `2147483647` se zyada hai: 64-bit integer use karo (C++ aur C me `long long`, Java me `long`).

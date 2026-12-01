Term ke ant me Kota ke ek bade coaching batch ki class teacher, Mrs. Fernandes, ke paas `n` students ke maths aur science ke marks hain. Student `i` ne maths me `m[i]` aur science me `s[i]` paaye.

Wo kehti hain ki student `B` student `A` ko **harata hai** jab `B` ne **dono** subjects me `A` se **strictly zyada** paaye: `m[B] > m[A]` aur `s[B] > s[A]`. Kisi subject me barabar marks us subject me harana nahi ginte.

**Students ke aise jodon `(A, B)` ki ginti print karo jahan `B`, `A` ko harata hai.**

Jaise, marks `(50, 60)`, `(60, 80)` aur `(70, 40)` ke saath: `(60, 80)`, `(50, 60)` ko harata hai; `(60, 80)` ko koi nahi harata, kyunki `(70, 40)` science me kam hai; `(70, 40)` kisi ko nahi harata. Jawab 1 hai.

Ek function `higherPairs(marks)` likho (Python aur C me `higher_pairs`). 70000 tak students ho sakte hain, to har joda jaanchna, lagbhag 4.9 billion ordered jode, bahut dheema hai. Jawab lagbhag `2.4 · 10^9` ho sakta hai, `2147483647` se zyada: iske liye 64-bit integer lo (C++ aur C me `long long`, Java me `long`).

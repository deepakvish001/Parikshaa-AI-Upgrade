You are given stamina points `s[1], ..., s[n]`. A squad is a set of **consecutive** students `l..r` (`l ≤ r`), and

**strength = (the smallest stamina in the squad) · (the sum of the stamina of everyone in the squad)**

**Print the largest strength of any squad.**

Write the function `bestStrength(s)` (in Python and C: `best_strength`) that returns this number. A squad can be one student, and several may share the smallest stamina. Trying every pair `l, r` is too slow for `10^5` students. The strength can reach `10^17`, so use 64-bit integers.

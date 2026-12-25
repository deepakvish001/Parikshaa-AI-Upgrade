Board `n` power cuts ka log rakhta hai. Cut `i` minute `s_i` par shuru aur minute `e_i` par khatam hota hai. Do cuts ek hi minute par shuru nahi hote, aur do cuts ek hi minute par khatam nahi hote.

Cut `B`, cut `A` ke **andar chhupa** hai jab `s_A < s_B` aur `e_B < e_A`.

Ek inspector window `L, R` ke baare me poochhta hai. Cut us window ka hai jab `L <= s_i` aur `e_i <= R`.

**Har window ke liye us window ke cuts ke wo pairs `(A, B)` gino jisme `B`, `A` ke andar chhupa hai.**

Function `nestedPairs(starts, ends, ls, rs)` likho (Python aur C me: `nested_pairs`) jo har window ki ek ginti lautaye.

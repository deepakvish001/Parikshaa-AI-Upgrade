Har window ke andar ke wo cut pairs gino jinme ek doosre ke andar ho.

`n` power cuts hain. Cut `i` minute `s_i` par shuru aur `e_i` par khatam hota hai. Koi do cuts ek minute par shuru nahi hote, aur koi do ek minute par khatam nahi.

Cut `B`, cut `A` ke **andar chhupa** hai jab `s_A < s_B` aur `e_B < e_A`.

Cut window `L, R` ka hai jab `L <= s_i` aur `e_i <= R`.

**Har window ke liye uske cuts ke un pairs `(A, B)` ki ginti lautao jinme `B`, `A` ke andar chhupa ho.**

Function `nestedPairs(starts, ends, ls, rs)` likho (Python aur C me: `nested_pairs`) jo har window ki ek ginti lautaye.

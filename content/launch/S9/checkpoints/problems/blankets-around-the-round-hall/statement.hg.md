**Circle me rakhe `n` cots ke liye blankets chunne ke tareeke gino, modulo `10^9 + 7`.** Aise `q` sawaalon ke jawab do.

Cots par `1` se `n` tak number hain, to cot `n`, cot `1` ke bagal me hai. Har cot par `m` colours me se ek ka blanket rakha jaata hai, har colour ke blankets unlimited hain.

Bagal wale do cots **matching pair** hain agar unke blankets ka colour same hai. Chahiye:

- theek `k` matching pairs, aur
- circle me ghoomte hue lagataar teen cots ka colour same na ho.

Do tareeke alag hain agar kisi cot number ko alag colour milta hai.

Function `countColourings(q, n, m, k)` likho (Python aur C me: `count_colourings`), jahan teeno lists me har sawaal ki values hain.

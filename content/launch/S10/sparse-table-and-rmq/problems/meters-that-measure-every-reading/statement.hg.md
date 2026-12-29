`n` transformers ek kataar me hain, aur transformer `i` ki rating `c[i]` hai. Block `l..r` me **base transformer** wo hai jiski rating block ke **har** transformer ki rating ko divide karti hai (apni rating ko bhi).

**Har query ke liye block `l..r` ke base transformers gino.** Same rating wale transformers alag alag gine jaate hain. Jawab `0` bhi ho sakta hai.

Function `baseCount(c, queries)` likho (Python aur C me: `base_count`) jo har query ki ginti usi kram me lautaye.

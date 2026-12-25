Ek maze game me hero point `(0, 0)` par khada hai aur use point `(w, h)` tak pahunchna hai. Har step ya to 1 right jaata hai (`x` 1 badhta hai) ya 1 upar (`y` 1 badhta hai). Alag alag points par `k` traps hain. Hero ke paas ek shield hai: path **zyada se zyada ek** trap se guzar sakta hai. Jo path do ya zyada traps se guzre wo fail ho jaata hai.

**Wo paths gino jo bina fail hue `(w, h)` tak pahunchte hain.** Do paths alag hain agar unke steps kahin alag hain. Ginti bahut badi ho sakti hai, to use `1000000007` se modulo karke do (yaani us number se divide karne par bacha remainder).

Function `safePaths(w, h, traps)` likho (Python aur C me: `safe_paths`) jo ye ginti lautaye.

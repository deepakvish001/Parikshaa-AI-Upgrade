`(0, 0)` se `(w, h)` tak ke right-aur-upar wale wo paths gino jo zyada se zyada ek trap se guzrein.

Har step ya to 1 right jaata hai (`x` 1 badhta hai) ya 1 upar (`y` 1 badhta hai). Alag alag points par `k` traps hain. Path **zyada se zyada ek** trap se guzar sakta hai. Jo path do ya zyada traps se guzre wo fail ho jaata hai.

Do paths alag hain agar unke steps kahin alag hain.

**Bina fail hue `(w, h)` tak pahunchne wale paths ki ginti modulo `1000000007` return karo** (us number se divide karne par bacha remainder).

Function `safePaths(w, h, traps)` likho (Python aur C me: `safe_paths`) jo ye ginti lautaye.

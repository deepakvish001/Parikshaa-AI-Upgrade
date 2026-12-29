Rassi par `n` patangein hain, har ek `R`, `W` ya `B`. Unhe saari `R`, phir `W`, phir `B` me **ek hi pass** me sort karo, string `s` (0 se) par teen markers ke saath: `lo = 0`, `mid = 0`, `hi = n - 1`, aur `swaps = 0`. **Jab tak `mid <= hi`** ye dohrao:

```text
if s[mid] is R:  if lo != mid: swap s[lo] and s[mid] and do swaps += 1
                 then lo += 1 and mid += 1
if s[mid] is W:  mid += 1
if s[mid] is B:  if mid != hi: swap s[mid] and s[hi] and do swaps += 1
                 then hi -= 1                      (mid does not move)
```

Swap hamesha do **alag** positions ko hilata hai. Positions same hon (`lo`, `mid` ke barabar, ya `mid`, `hi` ke) to na swap karo na gino, par markers phir bhi badhte hain. Alag positions par same colour ki do patangein phir bhi swap aur count hoti hain.

**Pass ke baad ki rassi aur swaps ki ginti print karo.**

`flagSort(s)` function likho (Python aur C me: `flag_sort`) jo `s` ko in rules se usi jagah sort kare aur swaps ki ginti lautaaye. Python me `s` letters ki list hai. C me ye `n` bhi leta hai.

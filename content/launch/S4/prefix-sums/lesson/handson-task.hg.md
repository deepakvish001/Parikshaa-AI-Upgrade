`n` aur `q` padho (1 ≤ n, q ≤ 2 · 10^5). Phir `n` integers `a[1..n]` padho, har ek |a[i]| ≤ 10^9 ke saath. Phir `q` lines padho, har ek `l r` jahan 1 ≤ l ≤ r ≤ n. Har query ke liye `a[l] + ... + a[r]` apni alag line me print karo.

Jab `n` aur `q` dono 2 · 10^5 hon, to har query par loop bahut dheema hai. Ek baar prefix array banao, aur har query ka jawab O(1) me do. 2 cheezon par nazar rakho: jod 2^31 paar kar sakta hai, aur range me uske dono sire shaamil hain.

`8 3`, bikri `12 9 15 7 20 11 8 14` aur queries `3 5`, `1 8`, `6 6` ke liye `42`, `96` aur `11` print karo.

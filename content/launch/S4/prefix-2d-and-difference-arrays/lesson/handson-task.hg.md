Ek quiz league me `n` players hain. Player `i` `a[i]` points se shuru karta hai. Phir `m` rounds hote hain. Har round me `l` se `r` tak har player ko `x` points milte hain. Negative `x` ek penalty hai. Saare rounds ke baad har player ke points print karo.

`n` aur `m` padho (1 ≤ n, m ≤ 2 · 10^5). Phir `n` integers `a[1..n]` padho, har ek |a[i]| ≤ 10^9 ke saath. Phir `m` lines padho, har ek `l r x` jahan 1 ≤ l ≤ r ≤ n aur |x| ≤ 10^9. `n` final values 1 line me, spaces se alag, print karo.

Jab `n` aur `m` dono 2 · 10^5 hon, to har round par loop bahut dheema hai. Difference array use karo: har round O(1), phir 1 pass. 3 cheezon par nazar rakho: player `r` round ke andar hai, round player `n` par khatam ho sakta hai, aur points 2^31 paar kar sakte hain.

`6 3`, points `10 0 25 5 0 12` aur rounds `2 5 4`, `1 3 -3`, `4 6 10` ke liye `7 1 26 19 14 22` print karo.

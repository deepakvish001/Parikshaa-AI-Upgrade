**Har sawaal ke liye batao ki base `b` me likhe `C(n, r)` ke end me kitne zeros hain.**

`C(n, r)` `n` logon me se `r` chunne ke tareekon ki ginti hai, jab order matter nahi karta: `C(n, r) = n! / (r! · (n - r)!)`, jahan `n! = 1 · 2 · ... · n` aur `0! = 1`.

Function `endingZeros(queries)` likho (Python aur C me: `ending_zeros`), jahan har query `n, r, b` hai.

**Saare employees ke gaps ka sum batao.**

- `n` employees hain. Employee `1` head hai. Baaki har employee `i` ka ek seedha boss `p` (`p < i`) hai.
- Employee ke **bosses** uska seedha boss, us boss ka boss, aur employee 1 tak sab hain.
- Employee ka **gap** uski salary aur **uske kisi bhi ek boss** ki salary ka sabse chhota fark hai.
- Employee 1 ka koi boss nahi, to koi gap nahi.

`totalGap(n, parent, salary)` likho (Python aur C me: `total_gap`) jo ye sum lautaye.

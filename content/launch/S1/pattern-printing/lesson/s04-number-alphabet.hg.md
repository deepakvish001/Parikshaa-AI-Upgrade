Number pattern ki shakal star pattern jaisi hi hoti hai; sirf **kya** chhaapte ho wo badalta hai. Ginti wahi rakho, aur `"*"` ki jagah number rakh do.

Udaharan 3 n = 4 ke liye chhaapta hai:

```text
1
1 2
1 2 3
1 2 3 4
```

Row i 1 se i tak chhaapti hai, numbers ke **beech** me space ke saath. Jaldi wala tareeka, pehle `j` aur phir `" "` chhaapna, har row ke ant me ek space chhod deta hai. Udaharan 3 pehle number ko chhod kar har number se **pehle** space chhaapta hai, `if (j > 1)` se, isliye koi row space par khatam nahi hoti.

Ek hi dhaancha bahut se patterns deta hai. Sirf chhapne wali value badalti hai:

| pattern (n = 3) | row i kya chhaapti hai |
|---|---|
| 1 / 22 / 333 | row number `i`, i baar |
| 1 / 12 / 123 | column number `j` |
| 1 / 2 3 / 4 5 6 | ek counter `k`: dono loops se pehle `k = 1` rakho, use chhaapo, phir `k++` |
| A / AB / ABC | letter `(char)('A' + j - 1)` |

Letter ke liye cast chahiye: akela `'A' + j - 1` 65 jaisa number hai, kyunki char number ki tarah rakha jaata hai. Cast ke saath j = 1 se A milta hai, j = 2 se B, aur aage aise hi.

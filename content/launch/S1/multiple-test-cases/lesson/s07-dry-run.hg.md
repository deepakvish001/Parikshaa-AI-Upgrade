**Udaharan 4: har case me even numbers gino.** Input me t = 2 hai. Case 1 `4 7 10` hai, case 2 `5 8` hai.

| kadam | t | case | x | evens | chhapa |
|---|---|---|---|---|---|
| t padho | 2 | – | – | – | – |
| case 1 shuru | 1 | 1 | – | 0 | – |
| 4, 7, 10 padho | 1 | 1 | 4, 7, 10 | 1, 1, 2 | – |
| case 1 ka ant | 1 | 1 | – | 2 | `2` |
| case 2 shuru | 0 | 2 | – | 0 | – |
| 5, 8 padho | 0 | 2 | 5, 8 | 0, 1 | – |
| case 2 ka ant | 0 | 2 | – | 1 | `1` |

"case 2 shuru" wali row dekho: `evens` phir se 0 hai, kyunki wo loop ke andar declare hua hai. Agar bahar declare hota, to case 2 2 se shuru hota aur `3` chhaapta.

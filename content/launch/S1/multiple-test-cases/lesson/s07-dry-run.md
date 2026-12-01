**Example 4: count the even numbers in each case.** The input has t = 2. Case 1 is `4 7 10`, case 2 is `5 8`.

| step | t | case | x | evens | printed |
|---|---|---|---|---|---|
| read t | 2 | – | – | – | – |
| case 1 starts | 1 | 1 | – | 0 | – |
| read 4, 7, 10 | 1 | 1 | 4, 7, 10 | 1, 1, 2 | – |
| end of case 1 | 1 | 1 | – | 2 | `2` |
| case 2 starts | 0 | 2 | – | 0 | – |
| read 5, 8 | 0 | 2 | 5, 8 | 0, 1 | – |
| end of case 2 | 0 | 2 | – | 1 | `1` |

Look at the row "case 2 starts": `evens` is 0 again, because it is declared inside the loop. If it were declared outside, case 2 would start at 2 and print `3`.

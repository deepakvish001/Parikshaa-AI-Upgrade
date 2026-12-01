| Example | Section | Input | Row i prints | What it teaches |
|---|---|---|---|---|
| 1 | row and column | `4` | i stars | the four steps, newline after the inner loop |
| 2 | triangle to pyramid | `4` | n − i + 1 stars | a count that falls |
| 3 | number patterns | `4` | 1 to i with spaces between | no space at the end of a row |
| 4 | hollow and diamond | `4` | border star, inside space | one border test per cell |
| 5 | dry run (below) | `3` | n − i spaces, 2i − 1 stars | two inner loops in one row |

Run each one in the Studio with a few values of n. Then change one thing at a time and predict the output before you run it: in Example 1, print `i` instead of `"*"` (you get 1 / 22 / 333 / 4444); in Example 4, change `||` to `&&` (now a cell must be in row 1 and row n at the same time, which is impossible for n = 4, so you see only spaces).

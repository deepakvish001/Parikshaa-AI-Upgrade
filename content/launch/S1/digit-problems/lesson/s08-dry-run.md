**Example 5: is 1221 a palindrome?** The program copies `n` into `original`, reverses `n` into `rev`, and compares. Follow the frames:

| Round | n before | digit | rev after | n after |
|---|---|---|---|---|
| 1 | 1221 | 1 | 1 | 122 |
| 2 | 122 | 2 | 12 | 12 |
| 3 | 12 | 2 | 122 | 1 |
| 4 | 1 | 1 | 1221 | 0 |

After round 4, `n` is 0 and the loop stops. `rev` = 1221 equals `original` = 1221, so it prints `YES`.

Why the copy matters: comparing `rev` with `n` would compare with 0, and almost every number would get `NO`.

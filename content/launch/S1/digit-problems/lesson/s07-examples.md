| Example | Section | Input | Output | What it teaches |
|---|---|---|---|---|
| 1 | the digit pattern | `40719` | `5 21 9` | count, sum and biggest in one loop |
| 2 | reversing | `9071` | `1709` | `rev = rev * 10 + n % 10` in 64 bits |
| 3 | number checks | `153` | `armstrong YES`, `perfect NO` | two passes on a copy |
| 4 | changing the base | `250 16` | `FA` | biggest place first, letters for 10 to 15 |
| 5 | dry run (below) | `1221` | `YES` | copy, reverse, compare |

Trace each one by hand, then try the edges: Example 1 with `0` (prints `1 0 0`), Example 2 with `1200` and `1000000009`, Example 3 with `9474` (Armstrong) and `28` (perfect), Example 4 with `0 2`, and Example 5 with `10`.

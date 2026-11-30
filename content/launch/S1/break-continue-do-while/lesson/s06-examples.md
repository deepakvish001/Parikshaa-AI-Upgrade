| Example | Section | Input | Output | What it teaches |
|---|---|---|---|---|
| 1 | break | `91` | `7` | stop at the first match |
| 2 | continue | `6` and `4 -2 7 0 -5 3` | `14 3` | skip a round with a guard |
| 3 | do-while | `0` | `1 0` | the body runs at least once |
| 4 | dry run (below) | `35` | `not prime` | a flag plus `break` |

Run each in the Studio. Then predict Example 1 with `97` (prime, so no `break`: 97), and change one word: in Example 2, replace `continue` with `break`. Now the first broken reading ends the whole loop, and the output is `4 1`. Always ask: should this stop the loop, or only this round?

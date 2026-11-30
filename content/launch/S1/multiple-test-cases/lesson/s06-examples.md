| Example | Section | Each case | Output for the sample | What it teaches |
|---|---|---|---|---|
| 1 | T in the input | `a b` | `7`, `6`, `14` | read t, one answer per line |
| 2 | shape | n, then n numbers | `9`, `-5`, `8` | the `for (tc ...)` form, read the whole case |
| 3 | reset | n, then n numbers | `6`, `30`, `5` | a fresh sum in every case |
| 4 | dry run (below) | n, then n numbers | `2`, `1` | count per case, fast I/O |

**Always test with the sample.** Paste the sample input into the Studio, run, and compare your output with the sample output **line by line**: same number of lines, same values, same order. Then add your own input with at least 2 cases; it catches most reset bugs. Try it: in Example 3, move `long long sum = 0;` above the `while` and check that you get `6`, `36`, `41`.

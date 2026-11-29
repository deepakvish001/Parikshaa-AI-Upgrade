| Example | Section | Input | Output | What it teaches |
|---|---|---|---|---|
| 1 | the trace table | `6` | `8` | trace a loop you cannot guess |
| 2 | off-by-one | `12 20` | `9 9` | both ends included: b − a + 1 |
| 3 | fixing a wrong loop | `4` | `10` | debug lines go to the error stream |
| 4 | dry run (below) | `5` and `-3 7 2 7 -9` | `7` | an invariant guides the loop |

For Example 1, before tracing, guess the output for n = 6. Most people cannot. After the trace, the answer is obvious. That is the point of tracing: it replaces guessing with a method.

For Example 3, run it in the Studio and look at the error output: four `DEBUG` lines, one per round, showing `sum` growing 1, 3, 6, 10. The judged output is only `10`.

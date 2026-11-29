| Example | Section | Input | Output | The idea |
|---|---|---|---|---|
| 1 | the shape of for | `7` | 5 lines of the 7 table | start; condition; change on one line |
| 2 | counting down and stepping | `20` | `20 19 … 1` and `0 5 10 15 20` | `i--` and `i += 5` |
| 3 | series and tables | `10` | `3628800 385` | a product from 1, a sum from 0, 64-bit |
| 4 | loop + if | `10` | `30 3` | pick values with an if |
| 5 | dry run (below) | `5` | `31` | a term that changes each round |

**When to choose for and when while.** Use `for` when you know the rounds before the loop starts: "from 1 to n", "every 5th number", "n times". Use `while` when the loop runs until something happens: "until the money runs out", "until n becomes 0". Both can do both jobs; picking the right one makes the code say what you mean.

For each example, count the rounds before running it (for example, Example 2's second loop runs 5 times for n = 20), then check your count against the output.

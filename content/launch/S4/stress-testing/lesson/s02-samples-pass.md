The samples are chosen to explain the statement, not to break your code. They are small and ordinary. The hidden tests are chosen to break code: n = 1, all values equal, all values negative, the largest values, ties, an answer of 0 or -1, many repeats.

Most WA bugs after the samples pass are one of these:

| bug | example | why the samples miss it |
|---|---|---|
| a wrong start value | `best = 0` when every value can be negative | the samples have a positive answer |
| off by one at an end | a search that never returns n | the answer is in the middle |
| repeats | two pointers that count 1 pair when equal values make more | the sample values are all different |
| a wrong greedy | "take the shortest first" | it works on the 3 samples |
| a forgotten case | n = 1, or an empty answer | no sample has it |
| overflow | a sum in `int` | the sample numbers are small |

There are 3 ways to look for the bug:

1. **Read the code again.** It is slow, and you tend to read what you meant, not what you wrote.
2. **Write edge cases by hand.** This is good and you should always do it. But you test only what you thought of, and the bug is usually the case you did not think of.
3. **Stress test.** The computer tries thousands of cases, including the ones you never imagined, and gives you the smallest one that breaks.

The 3rd way does not replace the 2nd. Use both: hand-made cases aimed at the weak spot you can see, and a stress test for the ones you cannot.

> **Note:** Small random tests catch wrong logic. They do not catch a slow solution, and they rarely catch overflow, because small values never overflow. For those, also run 1 test at the largest limits, and see the time and the sign of the answer.

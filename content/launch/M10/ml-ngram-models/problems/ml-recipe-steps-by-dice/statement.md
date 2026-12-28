A cooking app has counted which word follows which in its recipe steps. Now it wants to write new steps by itself: each next word is picked by a die, and words that came often are picked often.

`counts` is a table of whole numbers of shape `(V + 1, V + 1)`. Rows `0` to `V - 1` are words and row `V` is the start of a step. Columns `0` to `V - 1` are the next word and column `V` is the end of the step. `dice` has shape `(n, L)`: row `i` holds the dice for step `i`, each a number $u$ with $0 \le u < 1$.

Write step `i` like this. Begin in row `V`. For `s = 0, 1, ..., L - 1`:

1. Let $T$ be the sum of the row you are in. If $T = 0$, the step ends here.
2. Take $u$ = `dice[i, s]`. Add the counts of the row from the left. Pick the **first** column $j$ whose running sum is **greater than** $u \cdot T$:

$$c_0 + c_1 + \dots + c_j > u \cdot T$$

3. If $j$ is `V`, the step ends. Otherwise word $j$ is written at place `s`, and you go to row $j$.

**Write `roll_steps(counts, dice)`.** Return an int array of shape `(n, L)` with the written words. Every place after the end of a step holds `-1`. A step has at most `L` words. Dice left over after the end are not used by any other step. Every $u$ is a multiple of $1/256$, so $u \cdot T$ has no rounding error.

The program around your function reads the cases and prints the rows.

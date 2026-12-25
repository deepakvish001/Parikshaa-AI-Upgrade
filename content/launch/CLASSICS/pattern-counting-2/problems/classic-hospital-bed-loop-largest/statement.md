A hospital ward has `n` beds, numbered `0` to `n-1`, with one patient in each. Tonight everyone shifts: the patient in bed `i` moves to bed `a[i]`. No two patients go to the same bed.

A nurse makes a **loop** like this: start at any bed `i`, then go to `a[i]`, then to `a[a[i]]`, and so on, until she is back at bed `i`. The size of the loop is the number of different beds in it. A patient who stays in the same bed makes a loop of size 1.

**Find the size of the largest loop.**

Write the function `largestLoop(n, a)` (in Python and C: `largest_loop`) that returns this size.

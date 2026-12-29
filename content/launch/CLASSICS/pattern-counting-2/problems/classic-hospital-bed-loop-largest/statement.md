**Find the size of the largest loop.** There are `n` beds, numbered `0` to `n-1`, with one patient in each. The patient in bed `i` moves to bed `a[i]`, and no two patients go to the same bed.

A **loop** starts at any bed `i`, goes to `a[i]`, then to `a[a[i]]`, and so on, until it is back at bed `i`. Its size is the number of different beds in it. A patient who stays in the same bed makes a loop of size 1.

Write the function `largestLoop(n, a)` (in Python and C: `largest_loop`) that returns this size.

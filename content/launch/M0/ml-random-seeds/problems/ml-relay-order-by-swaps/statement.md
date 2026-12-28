On sports day the running order of a relay is decided by luck. The `n` runners stand in a line at places 0 to `n - 1`, each with a number on the shirt. We mix them with swaps, and we settle the **last place first**.

For $i = n-1$, then $n-2$, and so on down to 1:

1. Take the next random number $u$ from the list. It is at least 0 and less than 1.
2. Cut the distance from 0 to 1 into $i+1$ equal parts, numbered 0 to $i$: one part for each place that is not settled yet. Let $j$ be the number of the part that holds $u$. A $u$ exactly on a border belongs to the part that begins there.
3. The runners at places $i$ and $j$ swap. If $j = i$, nobody moves. Now place $i$ is settled and never changes again.

**Write `relay_order(shirts, u)`.** `shirts` is a 1-D array of whole numbers, the line at the start. `u` is a 1-D float array with `n - 1` random numbers: the first is for place `n - 1`, the last is for place 1. Return a **new** array with the shirt numbers in the final order. Do not change `shirts` or `u`. With one runner `u` is empty and the line stays as it is.

The program around your function reads the cases and prints the results. It also checks that `shirts` has not changed.

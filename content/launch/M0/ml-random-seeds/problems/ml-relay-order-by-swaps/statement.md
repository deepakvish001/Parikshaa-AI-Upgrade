Shuffle a line of shirt numbers with swaps, settling the **last place first**.

The `n` runners stand at places 0 to `n - 1`. For $i = n-1$, then $n-2$, and so on down to 1:

1. Take the next number $u$ from the list. It is at least 0 and less than 1.
2. Cut the distance from 0 to 1 into $i+1$ equal parts, numbered 0 to $i$: one per place not yet settled. Let $j$ be the part that holds $u$. A $u$ exactly on a border belongs to the part that begins there.
3. Swap the runners at places $i$ and $j$ (if $j = i$, nobody moves). Place $i$ is now settled for good.

**Write `relay_order(shirts, u)`.** `shirts` is a 1-D array of whole numbers, the line at the start. `u` is a 1-D float array with `n - 1` random numbers: the first is for place `n - 1`, the last for place 1.

**Return a new array with the shirt numbers in the final order.**

- Do not change `shirts` or `u`; the program checks that `shirts` is unchanged.
- With one runner `u` is empty and the line stays as it is.

The surrounding program reads the cases and prints the results.

At cricket practice, `n` small groups of players stand in a **circle**. Group `i` has total strength `a[i]`. Group `1` stands next to group `n`.

The coach joins them step by step. In one step he joins **two groups that are next to each other** in the circle. The new group stands in their place and its strength is the sum of the two. The step takes an effort equal to the **difference** between the two strengths (the larger minus the smaller).

The coach goes on until only one group remains.

**Find the smallest total effort.** You choose the order of joining.

Write the function `leastEffort(a)` (in Python and C: `least_effort`) that returns it.

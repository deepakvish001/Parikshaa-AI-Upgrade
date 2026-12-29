Join groups standing in a circle into one group with the smallest total effort.

There are `n` groups in a **circle**. Group `i` has total strength `a[i]`, and group `1` stands next to group `n`.

- In one step you join **two groups that are next to each other** in the circle.
- The new group stands in their place and its strength is the sum of the two.
- The step takes an effort equal to the **difference** between the two strengths (the larger minus the smaller).

You go on until only one group remains. You choose the order of joining.

**Return the smallest total effort.**

Write the function `leastEffort(a)` (in Python and C: `least_effort`) that returns it.

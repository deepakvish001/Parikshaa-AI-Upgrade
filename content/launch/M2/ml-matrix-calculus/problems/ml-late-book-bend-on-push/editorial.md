## Problem

**Find the loss, its slope, and how the slope changes when the weights move in given directions.**

```text
Input         Output
1             0.693147181
1 2 1 0.5 0   -0.500000000 -1.000000000
1             0.750000000 0.500000000
1
0 0
1 2
1 0
```

At `w = 0` the record bends with strength 0.25. The push moves its score by 1, so the slope changes by 0.25 of the record, (0.25, 0.5), plus the penalty's (0.5, 0).

## Understand The Problem

- A count of 3 is the same as writing the record three times.
- Labels are -1 and 1, so the familiar `p - y` is not the slope here.
- The penalty adds `lam * v` to the third result.

> **Note:** Records with a large score, right or wrong, hardly bend the loss. Only unsure records do.

## Coming Up With The Solution

### Example 1: one record with two weights

Take x = (2, 1), w = (0, 0), v = (1, 1) and no penalty. The score starts to move at speed 3. Times 0.25 that is 0.75. Back through x: (1.5, 0.75).

**Why this example?** It shows the three small steps that replace a whole table.

### Brute force

Fill a table with every pair of weights and multiply. With 12000 weights it needs 144 million cells, more than the memory allows.

### Optimal

Each record sees the push as one number, $x_i \cdot v$. Its own slope then changes by $c_i \, p_i(1-p_i)$ times that number over the sum of the counts, in the direction $x_i$. So one trip through `X` and one trip back give the answer. Write $p$ and $1-p$ and the loss through `np.logaddexp`, which stays finite for any score.

## Writing The Solution

Read the input, call `loss_slope_bend`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d k) and the extra space is O(n k + d k).

Common mistake: Leaving the label in the second slope. It comes in once from the slope and once from the push, and $(-1)^2 = 1$.

**To use a big table on one vector, push the vector through its factors.**

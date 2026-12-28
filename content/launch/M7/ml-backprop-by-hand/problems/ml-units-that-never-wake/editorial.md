## Problem

**Find the units with the output 0 on all rows, how far each is from waking, and how many weights no row reaches.**

```text
Input      Output
1          2 5
2 2 3      1 2
1 0        1.500000 0.000000
2 0
1 -1 -2
5 5 5
0 -0.5 2
1 1 1
1 1 -1
```

Units 1 and 2 never get above 0, with best scores -1.5 and 0; their 4 weights and the one weight behind a zero input make 5.

## Understand The Problem

- A score of exactly 0 still means asleep.
- An awake unit can have untouched weights too, when an input or the incoming gradient is 0.
- Untouched is about each row's share, not about the sum.

> **Note:** A step that is too large often causes this: the bias drops far below 0, and from then on no gradient can lift it again.

## Coming Up With The Solution

### Example 1: one unit on three rows

The scores are -4, -0.75 and -2. All are at most 0, so the unit sleeps. Raising the bias by 0.75 gives -3.25, 0 and -1.25: still asleep. Any rise above 0.75 wakes the second row. The gap is 0.75.

**Why this example?** It shows that the row nearest to 0 decides, not the first row and not the mean.

### Brute force

Compute each score with loops and then check all rows for each weight. With 600 rows, 200 inputs and 250 units that is 30 million products, too slow in plain Python.

### Optimal

Take the largest score of each column. At most 0 means asleep, and minus this value is the gap. For the weights, make one table that marks inputs that are not 0 and one that marks awake cells with a gradient. Their matrix product counts the rows that reach each weight; count its zeros.

## Writing The Solution

Read the input, call `sleep_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * d * m) and the extra space is O(n * m + d * m).

Common mistake: Counting zeros in the finished gradient. Two shares such as 1 and -1 cancel, though both rows reached the weight.

**The best row decides if a unit lives, and a unit without a live row learns nothing.**

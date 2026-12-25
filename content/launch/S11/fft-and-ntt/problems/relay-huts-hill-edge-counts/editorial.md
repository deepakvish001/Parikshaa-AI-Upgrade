## Problem

**Given the feeders on the top and left, find the counts on the last row and the last column.**

```text
Input     Output
2 3 2 1   5 16 46
1 0 2     14 46
1 1
```

With p = 2 and q = 1 the rows are 3, 6, 14 and 5, 16, 46. We print the second row and the third column.

## Understand The Problem

- `top[j]` feeds column `j` from above, `left[i]` feeds row `i` from the side.
- `p` belongs to every move to the right, `q` to every move down.
- Only the far border is printed, `R + C` numbers in all.

> **Note:** The rule is linear, so the far values are a sum of separate shares of the feeders.

## Coming Up With The Solution

### Example 1: one feeder, one target

Put only `top[1] = 1` and look at hut (2, 3). The feeder must first step down into column 1, then make 2 right steps and 1 down step in any order: 3 paths. Each has two q and two p, so the value is 3 · p² · q².

**Why this example?** It shows the exact share of one feeder, including the forced first step.

### Brute force

Fill the grid hut by hut. It has 1.6 billion huts at the largest size.

### Optimal

A top feeder at column j0 first steps down, so its share of `v(R, j)` is C(R−1+d, d) · q^R · p^d with `d = j − j0`. It depends only on d: convolve `top` with that list. A left feeder `e` rows above the bottom first steps right, and its share is (e + j')! / (e! · j'!) · p^(j'+1) · q^e with `j' = j − 1`. Put q^e / e! with the feeder, take 1/j'! and the power of p outside, and what remains is (e + j')!: a correlation with the factorials. For the last column, turn the grid: swap R with C, top with left, p with q.

## Writing The Solution

Read the input, call `relayEdges`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:relay-huts-hill-edge-counts-run]]

The time complexity is O((R + C) log(R + C)) and the extra space is O(R + C).

Common mistake: letting a border feeder walk along the border. It feeds only the hut next to it.

**For a linear grid rule, ask what one border value gives to one far cell, then make the sum a convolution.**

## Problem

**Find the narrowest pair of layers that copies `W` closely enough, and say whether it saves work.**

```text
Input        Output
2            1 0 20 0.600000
2 2 0.7 5    1 1 70 0.000000
4 0
0 3
3 4 0.1 10
1 2 0 1
2 4 0 2
3 6 0 3
```

The matrix with 4 and 3 on the diagonal has size 5. Width 1 keeps the 4 and misses 3, so the error is 0.6.

## Understand The Problem

- `k` is the width between the two thin layers.
- The error is measured against the size of `W` itself.
- The saving is a separate question: a pair can be close and still cost more.

> **Note:** The best copy of rank `k` is a known result of Eckart and Young.

## Coming Up With The Solution

### Example 1: a 4 by 6 layer

Say the strengths are 6, 3, 2. The squares add up to 49, so the size is 7. Width 1 leaves the root of 13 over 7, about 0.515. Width 2 leaves 2 over 7, about 0.286. With eps 0.3 the answer is width 2. It costs 2 · 10 = 20 for each input, less than 24.

**Why this example?** The two weak strengths count together, so judging by the 3 alone would give 0.43 and not 0.515.

### Brute force

For each width fit `A` and `B` by many rounds of trial. It is slow, and must start again for every width.

### Optimal

The singular value decomposition writes `W` as layers at right angles, ordered by strength. Because of the right angles, squared sizes simply add. So the squared error of width `k` is the sum of the squares after place `k`. One running sum from the weak end gives the errors of all widths. Take the first that fits, put the strengths into `A`, and compare the two costs.

## Writing The Solution

Read the input, call `thin_pair`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m n min(m, n)) and the extra space is O(m n).

Common mistake: Forgetting the root. The share of squares falls much faster than the error, so the width comes out too small.

**One decomposition shows the price of every width at once.**

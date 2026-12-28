## Problem

**Measure four misses for every proposal and name the first one that fails.**

```text
Input                  Output
1                      0.000000000 0.000000000 0.000000000 0.000000000 best
2 1 1 4                1.000000000 0.000000000 0.000000000 0.000000000 rules
2.00 1.00              0.000000000 0.000000000 5.000000000 0.000000000 slack
-1.00 2.00             0.000000000 0.000000000 0.000000000 3.000000000 slope
-7.00 -4.00
1.00 0.00 2.00
0.00 1.00 3.00
2.00 3.00 3.00 -2.00
2.00 2.00 3.00 0.00
1.00 3.00 5.00 -2.00
2.00 3.00 0.00 -2.00
```

Proposal 1 is (2, 3) with prices 3 and -2. The slopes are 4 - 7 + 3 = 0 and 6 - 4 - 2 = 0, both rules hold exactly, so it is best.

## Understand The Problem

- An exact rule can push both ways, so its price may be negative.
- A limit can only push back, so its price is 0 or more.
- Zero proposals of a kind (no limits, no exact rules) mean a miss of 0.

> **Note:** The check is far cheaper than solving. That is why solvers report these numbers at the end of a run.

## Coming Up With The Solution

### Example 1: a cost with one limit

Cost x² - 10x, limit x ≤ 3. At x = 3 the slope is 6 - 10 = -4: the cost still pulls to the right. A price of 4 pushes back with the same force, so x = 3 with price 4 is best. At x = 5 the slope is 0 but the rule is broken by 2.

**Why this example?** Pull and push can be seen on one line.

### Brute force

Check one proposal at a time and measure each slope by moving one entry of `x` up and down by 1 in the whole expression. For a quadratic this is exact, but each slope needs two full evaluations.

### Optimal

Compute `X @ A.T - b` and `X @ E.T - f` once for all proposals. Take each largest value with a start of 0, which also covers empty tables and proposals with room everywhere. The entry `j` of the slope of half $x^\top Q x$ gets half of row `j` and half of column `j` of `Q`. When nothing fails, `argmax` answers 0, so that case needs its own answer 4.

## Writing The Solution

Read the input, call `inspect`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(K · d · (d + m + p)) and the extra space is O(K · (d + m + p)).

Common mistake: Using `Q @ x` as the slope. It is right for a symmetric `Q`, so easy tests do not show the fault.

**Rules hold, prices have the right sign, unused limits are free, and all forces cancel.**

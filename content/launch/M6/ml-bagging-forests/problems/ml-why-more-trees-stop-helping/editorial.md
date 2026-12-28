## Problem

**Find the variance of a mean of trees that are all alike to the same degree, its floor, and the fewest trees that bring it to a goal.**

```text
Input         Output
4             40.000000 20.000000 8
100 20 4 30   40.000000 20.000000 -1
100 20 4 20   10.000000 0.000000 8
50 0 5 7      60.000000 60.000000 -1
60 100 9 59
```

With variance 100 and correlation 20 percent, four trees give 40 and the floor is 20. A goal of 30 needs eight trees; a goal of 20 cannot be reached.

## Understand The Problem

- `r` is in percent, so the covariance of two trees is `r · v / 100`.
- The floor is come near to but not reached, unless one tree is already there.
- When all the trees agree fully, more of them change nothing.

> **Note:** This is why a random forest looks at only a few features at each split. More trees shrink one part of the variance, less similar trees lower the other.

## Coming Up With The Solution

### Example 1: three alike trees

Variance 90, correlation 40 percent, goal 50. Pairs of different trees have 36. For three trees: 3 · 90 + 6 · 36 = 486, divided by 9 is 54. For four: 4 · 90 + 12 · 36 = 792, divided by 16 is 49.5. So four are needed, and the floor is 36.

**Why this example?** Counting the pairs by hand shows where both parts of the formula come from.

### Brute force

Try 1, 2, 3 trees and so on until the goal is met. The answer can be a billion and more for one forest, so this never ends in time.

### Optimal

`B` trees have `B` pairs of a tree with itself and `B(B − 1)` others. Dividing by `B · B` leaves `r·v/100` plus `(100 − r)·v / (100·B)`. The first part is the floor. The goal is met when `B` is at least `(100 − r)·v` divided by `100·goal − r·v`: whole numbers, so round up exactly. If the divisor is not positive, only a single tree that already meets the goal can help.

## Writing The Solution

Read the input, call `enough_trees`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Doing the division with fractions. A result of exactly 8 may come out as 8.000000000000002 and turn into 9.

**More trees remove the noise each tree has alone, never the noise they all share.**

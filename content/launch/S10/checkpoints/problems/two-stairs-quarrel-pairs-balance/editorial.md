## Problem

**Split the passengers over two stairs so that arguing pairs are apart and the two numbers are as close as possible.**

```text
Input   Output
7 5     1
1 2
1 3
1 4
5 7
6 7
```

The groups split as 1 against 3 and 2 against 1. Turning the second group the right way gives 4 against 3.

## Understand The Problem

- Every pair forces two different stairs.
- Passengers not linked by any chain of pairs choose independently.
- A loop with an odd number of pairs cannot be kept.

> **Note:** A passenger with no pair is a group of its own with difference 1.

## Coming Up With The Solution

### Example 1: two groups of different shape

Take one group that splits 4 against 1 and another that splits 3 against 1. The differences are 3 and 2, so turn them opposite ways and the best is 1.

**Why this example?** Only the difference of a group matters, not its size.

### Brute force

Try both stairs for every passenger. That is 2 to the power n ways and stops working near 25 passengers.

### Optimal

Colour each connected group with two colours; a clash gives `-1`. A group with colour counts `x` and `y` adds `x - y` or `y - x`. So take `d = |x - y|` and choose a subset of the values to be positive: with total `T` and subset sum `S` the result is `|T - 2S|`. The total is at most `n`, so there are only a few hundred different values. Replace `c` copies of one value by bundles of 1, 2, 4 and so on. Then run subset sum on a bitset.

## Writing The Solution

Read the input, call `bestBalance`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-stairs-quarrel-pairs-balan-run]]

The time complexity is O(n + m + n √n) and the extra space is O(n + m).

Common mistake: putting the biggest group first on the lighter side. It fails, for example, on differences 3, 3, 2, 2, 2.

**When a part can only be flipped, the problem becomes choosing signs, which is subset sum.**

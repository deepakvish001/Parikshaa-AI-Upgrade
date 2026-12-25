## Problem

**Arrange the prices in a circle with as many jumps of at least `D` as possible, and print one such order.**

```text
Input       Output
5 3         3
8 1 2 9 5   1 5 9 2 8
```

With `D = 3` the pairs 1, 2 and 8, 9 are too close. So at least two rising runs are needed, and 3 jumps is the best.

## Understand The Problem

- The circle also has the step from the last price to the first.
- A jump needs a difference of `D` or more.
- Any order that reaches the best number is accepted.

> **Note:** The number of jumps and the order are both checked.

## Coming Up With The Solution

### Example 1: three close prices

Take prices 4, 5, 6, 10 with `D = 3`. The prices 4, 5 and 6 are close together, so `M = 3` and there is at most 1 jump. The order 4, 10, 5, 6 has the jump 4 to 10.

**Why this example?** It shows that the crowd of close prices, not equal prices, sets the limit.

### Brute force

Try all orders and count. Even 12 baskets have hundreds of millions of orders.

### Optimal

Cut the circle at every step that is not a jump. Each piece rises by at least `D` at each step, so it holds at most one of any set of prices that lie within less than `D`. If the biggest such set has `M` prices, there are at least `M` pieces, hence at most `n - M` jumps. To reach it, sort and put position `i` into run `i mod M`. Two neighbours of a run are `M` positions apart, so they differ by `D` or more; otherwise `M + 1` prices would be close. Write the runs one after another.

## Writing The Solution

Read the input, call `bigSteps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:round-counter-big-price-steps-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: taking `M` as the most frequent price. That is right only when `D = 1`.

**Find the crowd that forces breaks, then build exactly that many runs.**

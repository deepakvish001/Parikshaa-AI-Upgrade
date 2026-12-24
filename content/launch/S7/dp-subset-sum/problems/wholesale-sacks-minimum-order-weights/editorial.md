## Problem

**Count the weights from 1 to `m` that one order can have, when each kind is skipped or ordered between `lo` and `hi` times.**

```text
Input   Output
4 20    10
3 2 3
5 1 1
4 3 3
7 2 5
```

With 3 kg (2 or 3 sacks), 5 kg (1), 4 kg (3) and 7 kg (2 to 5), ten weights up to 20 can be made.

## Understand The Problem

- A kind can be skipped, even though it has a minimum.
- If it is used, the number of sacks is at least `lo` and at most `hi`.
- Equal weights from different orders count once.

> **Note:** The minimum is what stops the usual trick. You cannot build a kind up one sack at a time from zero.

## Coming Up With The Solution

### Example 1: one kind with a gap

Take m = 16 and one kind of 3 kg with 2 to 4 sacks. The weights are 6, 9 and 12, so the answer is 3. Add a kind of 5 kg with exactly 1 sack: now 5, 11, 14 and 17 are new, but 17 passes 16. The answer is 6.

**Why this example?** It shows that 3 kg alone is not possible here, because of the minimum.

### Brute force

For each possible weight try every count of sacks. With `m` of 100000 one kind can cost 10^10 steps.

### Optimal

Keep a yes or no row for the kinds so far. For the next kind of weight `x`, the weight `s` is possible if it already was, or if one of `s - a·x`, ..., `s - b·x` was, where `a` and `b` are the limits. All these have the same remainder when divided by `x`. Walk along that chain and keep how many of the old values inside the window are yes: one enters and one leaves at each step. Each kind then costs `m` steps. Python can instead shift a bit set, doubling the shift.

## Writing The Solution

Read the input, call `countOrders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:wholesale-sacks-minimum-order-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: reading the new row inside the window, which orders the same kind twice.

**A block of allowed counts becomes a sliding window on each remainder.**

## Problem

**How do you order accounts by balance when the balances can be anywhere in the range of `int`?**

```text
Input   Output
3       2 5 8
8 50    2 8
2 -10
5 50
```

Account 2 owes money and comes first. Accounts 8 and 5 both hold 50, so the smaller id, 5, comes before 8.

## Understand The Problem

- Only the sign of the comparator's answer matters, not its size.
- The fields are `int`, so their difference may not fit in an `int`.

> **Note:** equal balances are not a draw here, the ids decide.

## Coming Up With The Solution

### Example 1: two far apart balances

Compare 1500000000 with -1500000000. The true difference is 3000000000, more than the largest `int`. In `int` it wraps to -1294967296, a negative number, so the rich account would be placed before the one in debt. `Integer.compare` answers 1, which is right.

**Why this example?** the values are ordinary `int` values, yet their difference is not.

### Brute force

Pick the lowest remaining account again and again, looking at balance and then id. It is right, but 20000 accounts need about 200 million looks.

### Optimal

A sort needs about n log n comparisons. Each comparison first calls `Integer.compare` on the balances, which only asks which is smaller and never subtracts. If that gives 0, compare the ids the same way. The same comparator then serves `Collections.min`, `Collections.max` and `sort`.

## Writing The Solution

Read the input, call `byBalance`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: casting the difference to `long` and back to `int`; the cast throws away the high bits and the sign can still be wrong.

**Compare, never subtract.**

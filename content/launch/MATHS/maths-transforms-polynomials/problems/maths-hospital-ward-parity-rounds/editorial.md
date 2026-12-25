## Problem

**Compute every day's number, where the sum of follow-ups is changed by its parity.**

```text
Input     Output
4 1       1 1 4 9 60
1 1 1 1
1 2 3 4
```

Day 1 sums to 1, which is odd, so it becomes 1·1. Day 2 sums to 2 and gets 2 added. Days 3 and 4 sum to 6 and 15 and give 9 and 60.

## Understand The Problem

- `r` is reduced modulo p before its parity is read.
- Every earlier day, even day 0, can matter.
- The rule makes `f` not linear in the earlier values.

> **Note:** Without the rule one series inverse would give everything. With it, no such formula exists.

## Coming Up With The Solution

### Example 1: three days

Let `f0 = 2`, all `g = 1` and `e = 3 3 3`. Day 1 has r = 2, so 5. Day 2 has r = 7, odd, so 21. Day 3 has r = 28, even, so 31.

**Why this example?** It shows both branches of the rule, and that each value feeds the next sums.

### Brute force

For every day add all earlier days again. With 60000 days that is about 1.8 billion multiplications.

### Optimal

Solve a range of days by halves. First finish the left half. Its days add to the right half exactly the product of their `f` with `g`, done by the number theoretic transform. Then solve the right half. In a small block, add the pairs inside the block directly; now `r` is complete, so apply the rule. The cost is `O(n log² n)`.

## Writing The Solution

Read the input, call `wardCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-hospital-ward-parity-rou-run]]

The time complexity is O(n log² n) and the extra space is O(n).

Common mistake: reading the parity before reducing modulo p, or using the series inverse trick as if the rule were not there.

**When a term depends on finished earlier terms, send the effect of the left half to the right half.**

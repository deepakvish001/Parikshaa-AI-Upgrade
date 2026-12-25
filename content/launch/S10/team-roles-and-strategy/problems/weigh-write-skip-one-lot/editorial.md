## Problem

**Drop exactly one lot so that the last bill is finished as early as possible.**

```text
Input   Output
3       9 2
2 6 1
3 2 4
```

Without lot 2, the weighing ends at minutes 2 and 3, and the bills end at minutes 5 and 9. The other two choices are later.

## Understand The Problem

- Farida never waits, so lot `k` is weighed at the sum of `a` up to `k`.
- Gopal waits only when the next lot is not weighed yet.
- The dropped lot removes its `a` and its `b`.

> **Note:** Testing every drop by simulation is too slow, so we need a formula for the finishing minute.

## Coming Up With The Solution

### Example 1: a slow lot in the middle

Take a = 1, 5, 1 and b = 1, 5, 1. The split values are 1 + 7 = 8, 6 + 6 = 12 and 7 + 1 = 8. The finish is 12. Dropping lot 2 removes the split at 2: lot 1 gives 8 - 5 = 3 and lot 3 gives 8 - 5 = 3, so the finish is 3.

**Why this example?** It shows that dropping a lot changes the left and the right splits by different amounts.

### Brute force

For each dropped lot, run both traders again. With 100000 lots this is about 10^10 steps.

### Optimal

After Gopal's last waiting point, say lot `k`, he writes without a break. So the finish is the sum of `a` up to `k` plus the sum of `b` from `k`, and the real finish is the largest such value. Drop lot `j`: every split with `k < j` loses `b[j]`, every split with `k > j` loses `a[j]`, and split `j` disappears. A running maximum on the left and a stored maximum on the right give each drop in one step.

## Writing The Solution

Read the input, call `skipOne`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:weigh-write-skip-one-lot-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: dropping the longest lot. It may lie outside the stretch that decides the finish.

**In a two-stage line, the finish is the best place to switch from the first worker to the second.**

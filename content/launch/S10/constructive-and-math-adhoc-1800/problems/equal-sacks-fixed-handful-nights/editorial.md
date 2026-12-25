## Problem

**Find the fewest nights to make all sacks equal when each night adds one kilo to exactly k sacks.**

```text
Input               Output
9 7                 9
3 5 3 6 3 5 3 5 3
```

The total is 36. Final weights 8, 9 and 10 need 36, 45 and 54 extra kilos, and none of them divides by 7. A final weight of 11 needs 63 extra kilos, which is 9 nights of 7.

## Understand The Problem

- `a[i]` is the weight of sack `i` now.
- `k` sacks get exactly one kilo each night, and one sack cannot get two in the same night.
- The answer counts nights, not kilos.

> **Note:** Do not choose the sacks yet. First find which final weights are possible at all.

## Coming Up With The Solution

### Example 1: three light sacks and one heavy one

Take weights 1, 4, 4 and k = 2. The total is 9. With T = 4 the extra is 3, which is odd. With T = 5 the extra is 6, so 3 nights, but the light sack needs 4 kilos. With T = 7 the extra is 12, so 6 nights, and the light sack needs 6. So the answer is 6.

**Why this example?** It shows that the total can divide well and still fail, because one light sack needs too many nights.

### Brute force

Try every choice of k sacks night after night and remember the patterns seen. It is exact, but the number of choices is huge for 100000 sacks.

### Optimal

Let T be the final weight and t the nights. The totals give `t*k = n*T - sum`. A sack gets at most one kilo a night, so `T - min ≤ t`, and `T ≥ max`. These rules are also enough: give the k kilos of each night to the sacks that still need the most. The second rule becomes `T*(n-k) ≥ sum - k*min`. Start at the smallest allowed T and try k values, since the remainder of `n*T` by k repeats after k steps. If n equals k, the differences never change.

## Writing The Solution

Read the input, call `fewestNights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:equal-sacks-fixed-handful-nigh-run]]

The time complexity is O(n + k) and the extra space is O(n).

Common mistake: Taking the largest weight as the final weight. Often T must be higher.

**Count the total first, then check that no single item needs more turns than there are.**

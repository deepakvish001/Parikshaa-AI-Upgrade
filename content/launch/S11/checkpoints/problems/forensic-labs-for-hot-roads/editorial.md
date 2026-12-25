## Problem

**For every `k`, place `k` labs so that the sum of the hottest roads on the way to them is smallest.**

```text
Input   Output
4 4     11 3 1 0
1 2 2
2 3 5
3 4 1
4 1 9
```

With one lab the road of heat 5 is paid by both stations on the far side. A second lab there removes those payments.

## Understand The Problem

- Only the hottest road of a route counts, so roads that close a loop with cooler ones never matter.
- A station with a lab pays nothing.
- The labs for `k` and for `k + 1` may be chosen freely.

> **Note:** Totals reach about 3·10^13, so they need 64 bits.

## Coming Up With The Solution

### Example 1: a line of three stations

Take roads 1-2 of heat 4 and 2-3 of heat 10. Joining 1 and 2 at heat 4 gives two branches worth 4 each. One closes. Joining station 3 at heat 10 adds 2 · 6 to the first, giving 16, against 10 for station 3, which closes. The closed values are 16, 10 and 4, and everything is 30. So the totals are 14, 4 and 0.

**Why this example?** It shows that each extra lab simply takes the next biggest branch.

### Brute force

Try every set of `k` stations and measure all damages. The number of sets grows like 2^n.

### Optimal

Allow only roads of heat up to `t`. A station is unhappy exactly when its group has no lab, so the total is a sum over groups of the merge process of size times the heat step, counted when the group has no lab. These groups form a tree with stations as leaves. A lab removes the payments on its path to the top. We want `k` leaves whose paths together are worth the most. At each merge keep the more valuable branch growing and close the other. Sort the closed values and subtract them one by one from the sum of all payments.

## Writing The Solution

Read the input, call `labDamage`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:forensic-labs-for-hot-roads-run]]

The time complexity is O(m log m + n log n) and the extra space is O(n + m).

Common mistake: extending the branch of the larger group instead of the more valuable one.

**Bottleneck sums become path covering on the merge tree.**

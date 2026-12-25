## Problem

**For each trip, find the smallest charge at u that keeps the battery from going below 0.**

```text
Input        Output
5 3          4
1 2 1 4      7
-4 3 -2 -1   0
3 5
2 5
1 1
```

Riding from 3 to 5 the running totals are 3, -1, -3 and -4. The lowest is -4, so the trolley must start with 4.

## Understand The Problem

- `change[i]` is the effect of the line above pole `i`, the same in both directions.
- The order of the lines matters, because the dip can come before the gains.
- The answer is minus the lowest running total, and never below 0.

> **Note:** Direction matters: the trip u to v and the trip v to u can need different charges.

## Coming Up With The Solution

### Example 1: a dip that comes early

A chain of three lines changes the battery by -5, +4, -1 from the bottom up. Going up, the totals are -5, -1, -2, so the need is 5. Going down, the changes are -1, +4, -5 with totals -1, 3, -2, so the need is only 2.

**Why this example?** The same lines need a different start when they are ridden the other way.

### Brute force

Walk each route and keep the lowest total. One trip can have 40000 lines, so 30000 trips cost about a billion steps.

### Optimal

For a climb of 2^k lines keep its total, lowest prefix and highest prefix. Two climbs join as total = a + b, low = min(low_a, total_a + low_b), and the same with max for high. Climb from u to the meeting pole and from v to the meeting pole. The v side is ridden downwards: its prefix at some point equals its total minus a prefix of the upward climb, so its lowest is total minus highest. Join with the u side.

## Writing The Solution

Read the input, call `startCharge`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:least-starting-charge-test-tro-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: joining both halves as climbs, which reads v's side in the wrong direction.

**A lifting table can carry any piece that joins in order, and reversing a piece swaps what you need.**

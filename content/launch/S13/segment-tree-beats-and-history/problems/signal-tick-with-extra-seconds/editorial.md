## Problem

**Cycles are cut on ranges and replaced one at a time. Find the gcd of all `c_i + d` on a range.**

```text
Input         Output
4 4 6         2
26 98 56 26   30
3 1 4 0       15
1 1 2 86      48
3 1 4 4
2 3 41
3 1 3 4
3 3 3 7
```

With 4 more seconds the cycles after the cut are 30, 90, 60 and 30, so one clock can tick every 30 seconds. The new cycle 41 becomes 45 and brings the tick down to 15.

## Understand The Problem

- The extra seconds `d` belong to one question only.
- For one signal the answer is `c + d`, which may be 200000000.

> **Note:** The gcd of the plain cycles does not help for another `d`: 9 and 14 have the gcd 1, but 10 and 15 have the gcd 5.

## Coming Up With The Solution

### Example 1: a block and one cut

Take cycles 7, 13, 25, 40. The longest is 40, the second is 25, and the differences among 7, 13, 25 have the gcd 6. A cut to 31 changes only 40 to 31. For `d = 5` the answer is gcd(36, 30, 6) = 6. Check by hand: 12, 18, 30, 36.

**Why this example?** The cut changed three differences to the longest cycle, but none of the stored ones.

### Brute force

Take the gcd over the range for each question. That is 500000 · 35000 = 17.5 billion steps.

### Optimal

A tick that divides `a + d` and `b + d` divides `a − b`. So one cycle plus `d` and the gcd of the differences are enough. The longest cycle changes too often, so leave it out: store the longest, the second longest, and the gcd of the differences among the rest. A cut above the second longest is then one assignment. Other cuts go down and merge groups, which pays for them. To join two blocks, take the gcd of both stored gcds and of the differences between their remaining values. If one block's longest is smaller than the other's, it is one of the remaining values too.

## Writing The Solution

Read the input, call `commonTicks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:signal-tick-with-extra-seconds-run]]

The time complexity is O((n + q log n) · (log n + log C)) amortized and the extra space is O(n).

Common mistake: forgetting the smaller of the two longest cycles when two blocks are joined.

**Keep the value that changes often outside the part that is slow to rebuild.**

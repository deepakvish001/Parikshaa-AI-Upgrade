## Problem

**Turn placement a into placement b with the fewest paired opposite steps, and print the plan.**

```text
Input   Output
6 3     2 1
5 5 1   2 1 2
1 1 3
```

Sorted starts are 1, 5, 5 and sorted targets 1, 1, 3. Here the shift is 1: the targets become 1, 3 and 7, where 7 is spot 1 after one turn. The walks are 0, -2 and +2.

## Understand The Problem

- One move always uses two different diyas, so a single diya can never move.
- Only the final count on each spot matters.
- The number of moves can be far above 2^31.

> **Note:** A line with `s` steps counts as `s` moves.

## Coming Up With The Solution

### Example 1: two diyas that must both seem to go forward

On 10 spots, two diyas at 9 must reach 1 and 7. The sums 18 and 8 differ by 10, so it is possible. One diya walks +2 to spot 1, the other -2 to spot 7.

**Why this example?** Going round through spot 0 changes the plain sum by 10, and only the sum modulo 10 is kept.

### Brute force

Search all placements breadth first. With `n` up to a billion this is hopeless.

### Optimal

A move adds 1 and subtracts 1, so the sum of spots modulo `n` is fixed. Unroll the circle. The walks of all diyas must add to zero. Sorted diyas go to sorted targets without overtaking, turned by a shift `k`, and each step of `k` adds `n` to the total walk. So `k = (sum a - sum b) / n`, the only choice. Half the total of the absolute walks is the number of moves. Pair walkers with two pointers, which needs fewer than `m` lines.

## Writing The Solution

Read the input, call `diyaMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:temple-tank-diyas-opposite-ste-run]]

The time complexity is O(m log m) and the extra space is O(m).

Common mistake: choosing the shift with the shortest total walk. Its clockwise and anticlockwise steps need not be equal, so no plan of moves produces it.

**An invariant does not only say when it is impossible, it can also fix the one free choice of the construction.**

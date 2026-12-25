## Problem

**Find the earliest minute by which k chosen machines can pack T boxes.**

```text
Input    Output
3 2 10   13
2 3 1
3 10 0
7 2 5
```

With 13 minutes, machine 1 packs 6 boxes, machine 2 packs 4 and machine 3 packs 1. The two largest give 10.

## Understand The Problem

- At most `k` machines work, and they are never swapped.
- A rest comes only between batches, so nobody waits for the rest after the last box.
- A half packed box does not count.

> **Note:** The best set of machines depends on the deadline. A machine that is quick at first may be poor in the long run.

## Coming Up With The Solution

### Example 1: a quick starter

Take one plug and two machines: `1 3 1000` and `2 100 0`. For 3 boxes the first one needs 3 minutes. For 4 boxes it must cool, so the second one is better: it needs 8 minutes.

**Why this example?** It shows that you cannot choose the machines before you know the time.

### Brute force

Move the clock minute by minute. The answer can be near 2 * 10^15, so this never ends.

### Optimal

If `x` minutes are enough, more minutes are also enough, so binary search on `x`. One round of a machine takes `b * t + r`. In `x` minutes it packs `x // round * b` boxes plus `min(b, left // t)`, where `left = x % round`. Cap each count at `T` to keep the sums small. Add the `k` largest counts and compare with `T`. An upper end is the time the first machine needs alone.

## Writing The Solution

Read the input, call `minMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sweet-box-machines-few-plugs-run]]

The time complexity is O(n log n · log A), A is the answer and the extra space is O(n).

Common mistake: dividing the left over minutes by `t` without the limit `b`, which packs boxes during the rest.

**Fix the time first, and the choice of machines becomes easy.**

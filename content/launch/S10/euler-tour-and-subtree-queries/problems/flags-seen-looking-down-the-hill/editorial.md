## Problem

**For every village, count the flags below it that stand higher than all flags on the way down.**

```text
Input       Output
5           3 2 1 1 1
1 1 2 2
4 6 3 8 5
```

From village 1, village 5 has height 5 but village 2 on the way has 6, so it is hidden. Village 3 is lower than village 1 itself. That leaves villages 1, 2 and 4.

## Understand The Problem

- `h[v]` is the height of the flag top, so heights can be compared directly.
- A flag of equal height blocks.
- One answer is needed for every village, not only for the top.

> **Note:** A walk from every village repeats the same work again and again. Look at the problem from the side of one flag.

## Coming Up With The Solution

### Example 1: one short line

Take a line 1, 2, 3 with heights 3, 1, 2. Flag 2 is blocked by village 1, so village 1 loses 1. Flag 3 is also blocked by village 1. The values are -1, 1, 1 and the subtree sums are 1, 2, 1. From village 2 both flags 2 and 3 are seen.

**Why this example?** Village 3 is hidden from 1 but seen from 2, which shows where the blocker matters.

### Brute force

Start at each village and walk its subtree with the highest flag so far. A path of 50000 villages needs more than a billion steps.

### Optimal

For flag u, let g be the closest village above it with a flag at least as high. A visitor at v sees u exactly when v is at or below u on the chain and strictly below g. So u should add 1 to all villages from u up to just under g. Put +1 on u and -1 on g, then take subtree sums. To find g, keep the path as a stack of heights that never rise, and binary search in it. When the walk leaves a village, put back the one stack entry that it overwrote.

## Writing The Solution

Read the input, call `seenFlags`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flags-seen-looking-down-the-hi-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: comparing only with the parent. A flag much higher up can hide it.

**When every start point needs an answer, ask instead which start points each item counts for.**

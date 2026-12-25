## Problem

**Give each athlete a new lane so that the total walking is exactly s.**

```text
Input   Output
9 38    9 8 7 5 4 6 3 2 1
```

In sample 1 the outer pairs walk 16, 12 and 8 lane widths, and one short swap of neighbours adds the last 2.

## Understand The Problem

- `p` must use every lane once.
- The walking is the sum of distances, in both directions.
- When no total equals `s`, the answer is `-1`.

> **Note:** The signed moves `p[i] - i` add up to 0. So the right moves equal the left moves, and the total walking is even.

## Coming Up With The Solution

### Example 1: six lanes and a total of 14

Take 6 lanes and s = 14, so 7 must go to the right. Swap lanes 1 and 6 for 5. Now 2 is left. Swap lanes 2 and 4 for 2. The result is 6 4 3 2 5 1.

**Why this example?** It needs one full swap and one shorter swap, which is the whole method.

### Brute force

Try every order of the lanes and add up the walking. With 100000 lanes the number of orders is beyond counting.

### Optimal

An athlete going right crosses some gaps between lanes. At most min(i, n-i) athletes can cross gap i each way, so the total is at most floor(n·n/2). Swapping the ends reaches it. So go from outside in, swap lane i with lane i + step, where step is the smaller of what is left and the distance to the mirror lane.

## Writing The Solution

Read the input, call `newLanes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:coach-new-lanes-exact-walking-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: stopping at the first pair that is too big, instead of using a shorter swap.

**First find which totals are possible, then build one.**

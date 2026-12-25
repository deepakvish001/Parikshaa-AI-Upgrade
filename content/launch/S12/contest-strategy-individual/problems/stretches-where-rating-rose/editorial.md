## Problem

**Count the stretches of races that end above the starting rating, with a floor.**

```text
Input            Output
5 100 90         6
-20 15 -5 -8 4
```

Six stretches end above 100; one of them only because the floor cut a loss.

## Understand The Problem

- Every stretch starts again from `start`.
- The floor acts after every race.
- Ending exactly at `start` does not count.

> **Note:** The floor can only help, so every stretch with a positive sum still wins.

## Coming Up With The Solution

### Example 1: a fall and a recovery

Take start 20, floor 18 and changes -9, 5. The stretch with both races goes to 18 and then 23. Its sum is -4, but its ending part 5 is above the gap 2, so it wins.

**Why this example?** It is the case that plain prefix sums miss.

### Brute force

Play every stretch. With 100000 races there are 5 billion of them.

### Optimal

The final rating is `max(start + sum(l..r), floor + best ending part)`. So a stretch wins if its sum is positive, or an ending part is larger than `gap = start − floor`. For fixed r, let J be the last j with `sum(j..r) > gap`; a stack of prefix minima finds it. Every l up to J wins. For l after J only the sum matters: count earlier prefix sums below `pre[r]`, in the positions from J to r − 1. Answer these counts offline with a Fenwick tree.

## Writing The Solution

Read the input, call `risingStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stretches-where-rating-rose-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: counting positive subarrays and forgetting the floor, or counting a stretch twice.

**A floored walk ends at the best of its suffixes.**

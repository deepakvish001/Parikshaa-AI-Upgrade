## Problem

**For each visit, find the smallest reach that collects at least `need` litres, or `-1`.**

```text
Input       Output
5 3         1
4 0 3 5 2   2
1 2         -1
2 3
3 4
4 5
3 7
3 9
3 100
```

At well 3 the reaches 0, 1 and 2 give 3, 8 and 14 litres. So the needs 7, 9 and 100 give 1, 2 and -1.

## Understand The Problem

- Every well within the reach gives all its water.
- Reach 0 is the well itself.
- Visits are independent, so nothing is used up.

> **Note:** `need` can be `10^15`, and the total water is up to `3 · 10^10`. Both need 64 bits.

## Coming Up With The Solution

### Example 1: two branches around a middle well

Well `c` holds 2. Branch A has 5 litres 1 pipe from `c`, branch B has 7 litres 2 pipes from `c`. For the tanker at A's well, reach 1 covers A and `c`: 7. Reach 3 also covers B: 14. So a need of 8 gives 3.

**Why this example?** The distance to the far branch goes through the middle.

### Brute force

Grow a search layer by layer from the tanker's well until there is enough water. A far need walks the whole tree, about 450 million steps in all.

### Optimal

Water within reach never falls as `r` grows, so binary search `r`. To get the water within `r` of `s`, take every centroid `c` above `s` at distance `d`: add the wells of its part within `r - d` of `c`, and take away those in the branch of `s`, which are counted lower down. With prefix sums by distance for each part and branch, each term is one lookup. A query costs about 15 steps of binary search times 15 centroids.

## Writing The Solution

Read the input, call `smallest_reach`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:nearest-radius-that-fills-tank-run]]

The time complexity is O(n log n + q log² n) and the extra space is O(n log n).

Common mistake: double counting the branch of `s`, or cutting the search range to the depth below the first centroid.

**If a ball sum is cheap, the smallest radius is a binary search away.**

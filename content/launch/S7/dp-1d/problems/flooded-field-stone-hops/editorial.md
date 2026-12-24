## Problem

**Count the routes from the first stone to the last with hops of lo to hi stones on dry stones only.**

```text
Input   Output
1 3     3
..#..
```

With hops of 1 to 3 the dry stones 0, 1, 3 and 4 give three routes: 0-1-3-4, 0-1-4 and 0-3-4. Stone 2 is wet.

## Understand The Problem

- `.` is dry and `#` is under water.
- A hop moves forward by `lo` to `hi` stones.
- The first and last stones are dry.

> **Note:** A flooded stone has 0 ways, but it can be hopped over.

## Coming Up With The Solution

### Example 1: a wet stone in the middle

Take field `...#.` with lo 1 and hi 2. ways[0] = 1, ways[1] = 1, ways[2] = 2, ways[3] = 0, and ways[4] = ways[2] + ways[3] = 2.

**Why this example?** The wet stone adds nothing but can still be crossed.

### Brute force

Try every hop from every stone and count the finishes. The routes grow exponentially with n.

### Optimal

The last hop to stone `i` starts in the window `i - hi` to `i - lo`. So `ways[i]` is the sum over that window, or 0 if `i` is wet. With `sums[j]` holding the total of the first `j` values, the window is `sums[i-lo+1] - sums[max(0, i-hi)]`. Add `mod` after subtracting, because the sums are stored as remainders.

## Writing The Solution

Read the input, call `countCrossings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flooded-field-stone-hops-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: adding every value of the window one by one, which is too slow for a wide window.

**A sum over a sliding window of earlier answers is a prefix sum job.**

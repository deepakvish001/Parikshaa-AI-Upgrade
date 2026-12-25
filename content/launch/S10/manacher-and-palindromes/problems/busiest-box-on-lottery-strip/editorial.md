## Problem

**Find the largest number of palindromic blocks that contain one box, and how many boxes reach it.**

```text
Input   Output
1221    3 2
```

In `1221` box 2 lies in `2`, `22` and `1221`, so its load is 3. Box 1 lies only in `1` and `1221`.

## Understand The Problem

- A block counts once for every box inside it.
- Both outputs refer to loads, not to blocks.
- A load can pass 2^31, so use 64 bits.

> **Note:** All blocks of one centre come from the longest one by cutting both ends.

## Coming Up With The Solution

### Example 1: a run of five equal digits from one centre

The centre in the middle of `66666` has blocks of length 5, 3 and 1. Together they add 1, 2, 3, 2, 1 to the five boxes: up, then down.

**Why this example?** It shows the shape that the four marks must draw.

### Brute force

Test every block and add 1 to each box in it, which is about n^3 work.

### Optimal

First find the longest palindrome of every centre, reusing mirrored radii inside the rightmost one. Say it runs from `first` to `last` and holds `half` nested blocks. Box by box, what they add rises by 1 for `half` boxes, stays flat, and falls by 1 for `half` boxes. So the slope changes by +1 at `first`, -1 at `first+half`, -1 at `last-half+2`, and +1 at `last+2`. After all centres, one running sum gives the slope and a second gives the load.

## Writing The Solution

Read the input, call `busiestBox`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:busiest-box-on-lottery-strip-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: marking only the longest block of each centre.

**Nested ranges add a trapezium, and second differences draw it in constant time.**

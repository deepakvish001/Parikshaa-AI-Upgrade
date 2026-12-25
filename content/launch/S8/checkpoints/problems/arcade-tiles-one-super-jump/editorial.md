## Problem

**Find the best score from the first to the last tile with jumps of length 1 to k and one jump of any length.**

```text
Input             Output
6 2               12
5 -4 -6 -3 -8 7
```

Tiles 2 to 5 are all negative. The super jump goes from tile 1 to tile 6 and skips them all, which scores 5 + 7 = 12.

## Understand The Problem

- You must land on tile 1 and on tile n, and their points count.
- A normal jump moves 1 to k tiles; the super jump moves any distance, once.
- You may also never use the super jump.

> **Note:** Using the super jump never has to be forced, so the answer is the better of the used and unused results.

## Coming Up With The Solution

### Example 1: a deep hole in the middle

Take points 3, -8, -8, 5 with k = 1. Without the super jump the score is 3 - 8 - 8 + 5 = -8. Jumping from tile 1 to tile 4 gives 8.

**Why this example?** It shows the one place where the super jump pays most.

### Brute force

For each tile look at every earlier tile and fill both tables. That is about 5 billion checks for 100000 tiles.

### Optimal

Keep two values per tile. The unused value takes the largest unused value of the last k tiles. The used value takes the larger of two things: the largest used value of the last k tiles, or the largest unused value of any earlier tile, which is where the super jump starts. The first two are window maxima, kept in queues with falling values. The third is one running maximum.

## Writing The Solution

Read the input, call `bestScore`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:arcade-tiles-one-super-jump-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: letting the super jump start from a used value, which allows it many times.

**A one-time power is an extra state, and an any-length jump is a running maximum.**

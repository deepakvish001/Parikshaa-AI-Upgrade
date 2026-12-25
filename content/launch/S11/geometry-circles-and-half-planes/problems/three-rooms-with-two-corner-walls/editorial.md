## Problem

**Build two corner-to-corner walls that do not cross, so that the smallest of the three rooms is as large as possible.**

```text
Input   Output
6       14
0 4
2 0
5 1
6 2
5 5
0 5
```

The hexagon has twice-area 43. The best plan gives rooms of twice-area 14, 14 and 15, so the smallest is 14.

## Understand The Problem

- A wall is a diagonal: it never joins neighbouring corners.
- Two walls that do not cross give two end rooms and one middle room.
- The answer is twice an area, so it is a whole number.

> **Note:** Walls may share a corner, but the two end rooms never share any floor.

## Coming Up With The Solution

### Example 1: a pentagon

In a pentagon each end room is a triangle of three corners in a row. Two such triangles can only share one corner, so both walls leave from the same corner. Try the five corners as the shared one and keep the best smallest room.

**Why this example?** It shows that walls from a common corner are often needed.

### Brute force

Try every pair of walls and measure the three rooms. There are about n to the power 4 pairs, hopeless for 20000 corners.

### Optimal

Guess a value X and ask if all rooms can have twice-area at least X. An end room is the polygon of corners i to j. It grows with j, so the shortest run from i that reaches X leaves the most for the others, and two pointers find all of them. For the first run from i, the second run must start at or after its end and finish before coming back to i. Those starts form a window that only moves forward, so a deque gives the smallest second room. The middle is the total minus both, and it must be at least X. Binary search X.

## Writing The Solution

Read the input, call `bestSmallestRoom`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:three-rooms-with-two-corner-wa-run]]

The time complexity is O(n log S), S is the area and the extra space is O(n).

Common mistake: forbidding the walls to share a corner, or forgetting that the second room may wrap past corner 0.

**To maximise the smallest part, fix a target and give every end part as little as the target allows.**

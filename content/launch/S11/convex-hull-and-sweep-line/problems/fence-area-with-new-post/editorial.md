## Problem

**For each possible new post, find twice the area of the rope around the old posts and that one.**

```text
Input   Output
4 5     32
0 0     40
4 0     48
4 4     40
0 4     48
2 2
6 2
6 6
-2 2
2 -4
```

The square has doubled area 32. (6, 2) adds one triangle of doubled area 8, giving 40. (6, 6) adds two of them, giving 48.

## Understand The Problem

- Every new place is separate.
- A place inside or on the fence keeps the old value.
- Doubling the area keeps the answer whole.

> **Note:** The new area is the old one plus one triangle for every side the new post can see from outside.

## Coming Up With The Solution

### Example 1: a post far to one side

Take the square (0, 0), (2, 0), (2, 2), (0, 2) and a post at (8, 1). Only the right side is seen. Its triangle has base 2 and height 6, so area 6. The doubled area goes from 8 to 20.

**Why this example?** The seen side is found by the turn test alone, and the other three sides stay.

### Brute force

Rebuild the hull for every place and measure it. That is about n log n work per place, far too slow.

### Optimal

A side is seen when the new post is strictly on its outer side. Seen sides form one cyclic run. Using post 0, two cross products tell which of its two sides are seen; if needed, a binary search in the fan, towards the new post or directly away from it, gives a seen side and an unseen side. Between them, binary search the last seen side in each direction. The triangles of the run sum to a difference of prefix cross sums plus one cross product with the new post, so each place costs O(log n).

## Writing The Solution

Read the input, call `grownAreas`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fence-area-with-new-post-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: forgetting that the run may pass from the last post to post 0, or walking the run side by side.

**On a convex polygon the visible part is one run, so find its two ends.**

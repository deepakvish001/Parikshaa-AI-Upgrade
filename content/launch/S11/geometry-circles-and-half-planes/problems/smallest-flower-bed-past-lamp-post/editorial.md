## Problem

**Find the smallest area that a straight wall through the lamp post can cut off.**

```text
Input   Output
4 0 0   8.000000000
-2 -2
2 -2
2 2
-2 2
```

The post is the centre of the square, so turning the wall never changes the two areas: both are 8.

## Understand The Problem

- The wall is a full chord of the polygon that contains the post.
- Every direction is allowed, so there are infinitely many walls.
- The post is strictly inside, so both parts always have a positive area.

> **Note:** A wall is named by its direction. Turning it by half a turn gives the same wall with the two sides swapped.

## Coming Up With The Solution

### Example 1: a post at the middle of weight of a triangle

Take the triangle (0,0), (6,0), (0,6) with the post at (2,2). Its area is 18. A wall from a corner through the post halves it, so each part is 9. The slanting wall from (0,4) to (4,0) is parallel to the long side and has the post in its middle. It cuts off a small triangle of area 8.

**Why this example?** Here the best wall passes through no corner. The post is exactly in its middle.

### Brute force

Try many directions between every two corners and cut the whole polygon each time. That is at least n times n work, which is hopeless for 40000 corners.

### Optimal

Turn the wall by a tiny angle. With arm lengths r and s, one side gains s²/2 and loses r²/2 per radian. So the area can only be smallest when a wall end is at a corner, or when r equals s. Keep one pointer on the edge at each end and turn until the first end reaches a new corner. For a fixed edge pair, r = s means the end point lies on one edge line and its mirror image lies on the other: two linear equations. Prefix sums of triangles give each area at once.

## Writing The Solution

Read the input, call `smallestBed`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:smallest-flower-bed-past-lamp-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: trying only walls through corners. The triangle above needs a wall through no corner.

**A moving line through a point stops improving when the point is in the middle of its chord.**

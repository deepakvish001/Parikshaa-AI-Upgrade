## Problem

**For each endless line, count the corners of a convex polygon strictly on its left and strictly on its right.**

```text
Input     Output
4 4       1 1
0 0       2 0
4 0       4 0
4 4       2 2
0 4
0 0 4 4
0 0 4 0
5 0 5 1
1 9 1 0
```

For the diagonal from `(0,0)` to `(4,4)`, the posts `(4,0)` and `(0,4)` are on different sides and the other two are on the line, so the answer is `1 1`.

## Understand The Problem

- The path is a whole line, not a piece from A to B.
- Left and right depend on the direction from A to B.
- A post on the line is in neither count.

> **Note:** `n` and `q` are both large, so one path cannot look at every post.

## Coming Up With The Solution

### Example 1: a hexagon

Go around a hexagon and write the cross product of each post for one path: −3, −1, 2, 5, 3, −2. The values rise to 5 and then fall. Positives form one block of 3, negatives the rest, 3.

**Why this example?** Seeing one rise and one fall is the key to binary searching.

### Brute force

Compute the cross product of every post for every path: 300 million operations.

### Optimal

With anticlockwise order, side directions turn steadily. Rotate so that the lowest post is first; then the sides are sorted by angle. The smallest value of `cross(d, p)` is at the start of the first side with direction not before `d`, the largest at the first one not before `−d`. From smallest to largest the value never falls, and on the other chain it never rises. Binary search each chain for values above zero and below zero and add the two parts.

## Writing The Solution

Read the input, call `countSides`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stones-on-each-side-of-path-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: taking `right = n − left`, which counts posts on the line.

**A convex shape gives one hill and one valley, and both sides of a hill can be searched.**

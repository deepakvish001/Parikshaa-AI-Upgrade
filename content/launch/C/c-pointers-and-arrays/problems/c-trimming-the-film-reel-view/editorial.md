## Problem

**How do you take smaller and smaller views of one reel without copying a frame?**

```text
Input       Output
5 3         3 8 6 16
4 8 2 6 1   3 8 6 23
1 2 3       2 9 6 15
2 3 9
1 2 10
```

The first cut points at frame 2 with length 3. After the write it reads 8, 9, 6. The last cut moves the start one frame further and keeps what is left.

## Understand The Problem

- `from` counts inside the current view, not inside the reel.
- A count that is too large is clipped.
- The view reads the reel itself, so writes show in it.

> **Note:** `count` and `from` can be a billion.

## Coming Up With The Solution

### Example 1: a cut of a cut

Take the reel 3, 1, 4, 1, 5. `cut(view, 2, 4)` points at the 1 and has length 4. Then `cut(view, 3, 9)` moves two frames on: the start is the reel's fourth frame, two frames are left, so the length is 2 and the view is 1, 5.

**Why this example?** the second cut counts from the first view, and it is clipped.

### Brute force

Keep a list of the positions in the view and build a new list at every cut. It is right, but it copies up to 2000 entries each time and hides that nothing needs to move.

### Optimal

A slice is two values. For a cut inside the view, the new pointer is `s.ptr + (from - 1)` and the frames left are `s.len - (from - 1)`; the length is the smaller of that and `count`. Compare in this way and never add `from` to `count`, which keeps the numbers small. If `from` is past the end, set the length to 0. `total` walks from `ptr` to `ptr + len`.

## Writing The Solution

Read the input, call `cut`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(1).

Common mistake: clipping against the reel's `n` instead of the current view's length, so a cut shows frames the view did not have.

**A slice is a start and a length over data that someone else owns.**

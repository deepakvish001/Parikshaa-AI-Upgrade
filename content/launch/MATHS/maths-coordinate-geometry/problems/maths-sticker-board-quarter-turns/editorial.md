## Problem

**Find how many stickers must be added so that a quarter turn changes nothing.**

```text
Input   Output
4 1 1   5
3 1
1 3
1 1
2 2
```

Measured from the nail, two points of one family miss their two partners, the nail is complete by itself and (1, 1) misses three: 5 in all.

## Understand The Problem

- Turning changes only the positions; stickers have no names.
- A sticker on the nail never moves.
- Turning left or right asks for the same set, because three left turns make one right turn.

> **Note:** Added stickers must also have their own turned images, not only the original ones.

## Coming Up With The Solution

### Example 1: one lonely sticker

Nail (0, 0) and a sticker at (3, 1). A turn gives (-1, 3), then (-3, -1), then (1, -3), then (3, 1) again. So 3 stickers are missing.

**Why this example?** It shows one whole family of four.

### Brute force

Keep a list, turn every point in it and append what is missing. Searching the list each time is quadratic.

### Optimal

From the nail, a point is `(dx, dy)`. An anticlockwise quarter turn gives `(-dy, dx)`: the east direction (1, 0) goes to north (0, 1) and north goes to west. Four turns give the start again, so points split into families of 4, and the nail is alone. The final set must contain the whole family of every sticker, and that is enough, since turning then only moves points inside a family. So the answer is the size of all touched families minus n. A hash set does it in one pass.

## Writing The Solution

Read the input, call `stickersNeeded`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-sticker-board-quarter-tu-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: adding only one turned copy, or turning around (0, 0) instead of the nail.

**Move the centre to zero, turn with (-y, x), count whole families.**

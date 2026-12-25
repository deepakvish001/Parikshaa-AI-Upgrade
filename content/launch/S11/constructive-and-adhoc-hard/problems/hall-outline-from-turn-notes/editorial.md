## Problem

**Draw a simple axis-parallel outline whose turns are the given string, or report that there is none.**

```text
Input      Output
1          4 1
LLRLRLLL   4 2
           3 2
           3 3
           2 3
           2 4
           1 4
           1 1
```

The walk has 4 more left turns than right turns, so a hall exists. Two bumps are added to a square.

## Understand The Problem

- `s_i` is the turn at corner `i`, not the direction of a wall.
- The walk may go either way round the hall.
- Sizes are free; only the order of the corners matters.

> **Note:** Walls of different lines never overlap, which makes checking the idea easy.

## Coming Up With The Solution

### Example 1: one notch removed and put back

Take `LLLLLR`, 5 left and 1 right. The pattern `LLR` appears, so replace it by `L`; four left turns remain, a square. To go back, one corner of the square gets a small step: two new lines, one beside each wall of that corner.

**Why this example?** Every longer word comes from the square in this way.

### Brute force

Try all wall lengths and keep the first closed walk without crossings. Only about 10 corners are possible.

### Optimal

Going round a simple outline turns by one full circle, so lefts and rights differ by exactly 4. If they differ by -4, swap the letters and mirror the drawing at the end. While more than 4 corners remain, some `LLR` exists; replacing it by `L` keeps the difference. A square solves the end. Undoing a replacement adds a rectangle so small that nothing else is near it. Only the order of the wall lines matters, so each new line is inserted next to an old one in a linked list, and coordinates are the final positions in the lists.

## Writing The Solution

Read the input, call `hallOutline`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hall-outline-from-turn-notes-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: keeping real coordinates and moving them all on each step, which is quadratic.

**Shrink the word to a square, then grow the drawing back.**

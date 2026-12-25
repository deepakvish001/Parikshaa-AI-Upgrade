## Problem

**Follow the turning rules of the machine and report the cleaned cells and the stopping cell.**

```text
Input   Output
3 4     10 2 1
....
.#..
....
```

The machine cleans the top row, goes down the right column, comes back along the bottom row and steps up once. At that cell no side is open.

## Understand The Problem

- The preferred side changes only when the machine turns.
- After using the other side, the preferred side is the opposite of the side really used.
- A cleaned cell blocks the way exactly like boxes.

> **Note:** This is not a plain spiral. In an open place where both sides are free, the preferred side decides the whole rest of the walk.

## Coming Up With The Solution

### Example 1: a forced turn

The preferred side is right. Suppose the right side is blocked, so the machine turns left. The new preferred side is right again, the opposite of left. Flipping the old value would give left, which is wrong.

**Why this example?** The fallback turn is the only place where the two readings of the rule differ.

### Brute force

Keep the cleaned cells in a list and search it at every look. On 200000 cells that is about 10^10 comparisons.

### Optimal

Keep the position, the direction 0 to 3 and the preferred turn. Try straight, then the preferred side, then the other. A right turn adds 1 to the direction and a left turn adds 3, modulo 4. Every move cleans a new cell, so the loop runs at most r·c times. Marking the cell in the grid makes each check constant.

## Writing The Solution

Read the input, call `scrub`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:floor-scrubber-alternate-turns-run]]

The time complexity is O(r·c) and the extra space is O(r·c).

Common mistake: flipping the preferred side blindly after a turn, or keeping it on right like a spiral walk.

**In simulation problems, store the whole state in a few variables and update each one exactly as the sentence says.**

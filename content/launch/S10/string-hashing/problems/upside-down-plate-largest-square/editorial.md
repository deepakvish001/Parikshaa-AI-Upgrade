## Problem

**Find the largest square block whose turned form also appears on the page, and the first such block.**

```text
Input   Output
3 5     2 1 1
abzdc
cdyba
efghi
```

In sample 1 the block at row 1, column 1 turns into the block at row 1, column 4. No side 3 block has its turned form on the page.

## Understand The Problem

- The turned block is compared with blocks of the original page.
- The two blocks may overlap or be the same.
- The page is at most 300 by 300.

> **Note:** If a block works, every smaller block inside it works too: its turned form lies inside the partner. So the sides that work have no gaps.

## Coming Up With The Solution

### Example 1: a block that is its own turned form

Take a 2 by 2 block with rows `pq` and `qp`. Turning it gives the last row reversed on top, `pq`, and then `qp`. It is the same block, so it is hidden with itself as the partner.

**Why this example?** The partner does not have to be a second place on the page.

### Brute force

For each side, write every block out as text. The work grows with the fourth power and more of the side, far too slow for 300.

### Optimal

Turn the whole page by 180 degrees once. A turned block of the page is now an ordinary block of this turned page. Build a 2D prefix hash for both, with one base across and another down, so each block hash costs a few multiplications. For a side `k`, store the hashes of the turned page, then scan the page in reading order. Binary search `k`. Use a 61 bit prime modulus.

## Writing The Solution

Read the input, call `upsideSquare`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:upside-down-plate-largest-squa-run]]

The time complexity is O(r · c · log(min(r, c))) and the extra space is O(r · c).

Common mistake: using the same base for rows and columns. Then a block and its diagonal mirror get the same hash.

**Change the whole grid once, and the change no longer has to be done block by block.**

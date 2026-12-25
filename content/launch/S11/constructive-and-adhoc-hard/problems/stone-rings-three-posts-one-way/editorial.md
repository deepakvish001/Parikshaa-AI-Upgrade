## Problem

**Find the fewest one-way moves that turn arrangement `s` into arrangement `t`.**

```text
Input   Output
1       4
ABCA
CCCB
```

Ring 4 is the largest one that stands wrong, and it moves once. Rings 1 to 3 gather on post C with 3 moves and are then already where `t` wants them, so the answer is 4.

## Understand The Problem

- `s_i` and `t_i` are the posts of ring `i`.
- Posts are passed only in the order A, B, C, A.
- The number is exact; only its printing uses the remainder.

> **Note:** Because moves go one way, carrying a tower one step and two steps cost different amounts.

## Coming Up With The Solution

### Example 1: the largest ring needs two moves

Let `s = AA` and `t = CC`. Ring 2 must move A to B and B to C. First ring 1 goes to C (2 moves), ring 2 goes to B, ring 1 goes to A, ring 2 goes to C, and ring 1 goes to C (2 moves). That is 7 moves.

**Why this example?** It shows that the small tower has to move again in the middle.

### Brute force

Search all arrangements breadth first. There are `3^n` of them, so it stops near 15 rings.

### Optimal

Let `one[m]` and `two[m]` be the moves to carry a tower of `m` rings one and two steps: `one[m] = 2·two[m−1] + 1` and `two[m] = 2·two[m−1] + one[m−1] + 2`. To gather onto post `p`, walk from the largest ring down: a ring already on `p` is skipped, otherwise add its moves and the tower cost, and the smaller rings now need the post two steps after the ring. For the largest ring that differs, gather `s`, move it, carry the tower once more if it needs two moves, then spread. Spreading backwards is gathering in the mirrored circle.

## Writing The Solution

Read the input, call `ringMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stone-rings-three-posts-one-wa-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using the same direction for the spreading half.

**Solve the largest piece first; everything smaller is then forced.**

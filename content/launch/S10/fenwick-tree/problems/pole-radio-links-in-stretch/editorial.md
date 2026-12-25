## Problem

**For each stretch, count the pairs of poles that can talk directly and lie inside it.**

```text
Input       Output
5 3         6 2 3
6 2 3 5 1
1 5
2 4
1 3
```

The whole line has 6 talking pairs. Stretch 2..4 keeps (2,3) and (3,4), and stretch 1..3 keeps three.

## Understand The Problem

- Every pole between the two must be strictly lower than both.
- A pole of the same height blocks the view.
- Both poles of a pair must be inside `l..r`.

> **Note:** Poles outside the stretch never change whether two inside poles can talk. So the pairs are fixed once.

## Coming Up With The Solution

### Example 1: a tall pole in the middle

Heights 3, 1, 4, 2. Neighbours give 3 pairs. Poles 1 and 3 talk over the pole of height 1. Pole 1 cannot talk to pole 4, because height 4 is in the way. There are 4 pairs.

**Why this example?** It shows that a tall pole cuts the line into two sides.

### Brute force

For each question walk from every pole to the right while it can still see. This is up to about 2.5 billion steps in all.

### Optimal

Keep a stack of poles from high to low. When a new pole comes, it talks to every lower pole it pops, and to the first pole that is not lower. If that one is equal, pop it too. So there are fewer than `2n` pairs. Now each question asks for pairs `(i, j)` with `l ≤ i` and `j ≤ r`. Sweep `j` as `r`, add 1 at `i` in a Fenwick tree, and count positions from `l`.

## Writing The Solution

Read the input, call `linksInside`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pole-radio-links-in-stretch-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: keeping an equal pole on the stack, so that a later pole seems to see through it.

**When only few pairs can matter, list them first, then count them by their two ends.**

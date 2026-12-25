## Problem

**Find the fewest moves for the king to reach the goal without stepping on attacked squares.**

```text
Input   Output
4 4     3
.E..
.B..
K...
R...
```

The rook below the king attacks the squares above it, and the bishop attacks along diagonals. A walk of 3 moves avoids them all.

## Understand The Problem

- A piece stops every line that reaches it.
- Your king is not a piece in the way.
- The king moves like a real king, one square in 8 directions.

> **Note:** Attacks never change, so they can be worked out once before walking.

## Coming Up With The Solution

### Example 1: a rook shielded by a bishop

Take the row `R.B..`. The rook covers columns 2 and 3, and stops at the bishop. The squares to the right of the bishop are free from the rook, and a bishop cannot attack along a row.

**Why this example?** It shows that an attack stops at any piece, even one of the other kind.

### Brute force

From each square walk all 8 lines to the first piece. On a board of one row and 100000 columns this is about ten billion steps.

### Optimal

For one direction, a square is attacked if the previous square holds the right piece, or if it is empty and itself attacked from that side. Visit rows and columns in an order where the previous square is already done. Do this for all 8 directions, rooks for 4 and bishops for 4. Then a breadth first search over safe squares gives the answer.

## Writing The Solution

Read the input, call `safeWalk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:king-walks-past-rooks-and-bish-run]]

The time complexity is O(n · m) and the extra space is O(n · m).

Common mistake: letting attacks pass through pieces, or forgetting that the goal itself may be attacked.

**Precompute the dangers in linear time, then search as usual.**

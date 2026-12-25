## Problem

**Count the ways to cover all free tiles with exactly `k` closed rings.**

```text
Input   Output
3 3 1   1
...
.#.
...
```

Every free tile around the trapdoor has exactly two free neighbours, so both its cables are forced and they form one ring.

## Understand The Problem

- Every free tile has exactly two cables, to two of its side neighbours.
- A way is a set of cables, so the direction of a ring does not matter.
- A ring may go around another ring.

> **Note:** Choosing cables so that every tile has two is only half the work: the number of rings depends on how they connect.

## Coming Up With The Solution

### Example 1: a 4 by 4 floor

On a free 4 by 4 floor, four rings can only be the four 2 by 2 squares, so the answer for `k = 4` is 1. For `k = 2`, an outer ring around the border with a small ring in the middle is one of the ways.

**Why this example?** Two floors with the same cable ends on the frontier can still differ in which ends are connected, and that decides when a ring closes.

### Brute force

Draw the cables tile by tile and count the rings at the end. A 10 by 10 floor has far too many coverings.

### Optimal

Go tile by tile. The frontier has `w + 1` places where a cable may leave the done part. The pieces never cross, so mark each end as left or right, like brackets. A new tile takes the end from its left and from above. With none, it starts a new pair. With one, it passes it right or down. With two right-and-left ends of different pieces they just join. With two ends of the same kind, one partner changes its mark. When a left end meets the right end of the same piece, a ring closes, so add 1 to the ring count and drop states above `k`.

## Writing The Solution

Read the input, call `countRings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:exactly-k-light-cable-rings-run]]

The time complexity is O(h · w · states · k) and the extra space is O(states · k).

Common mistake: forgetting to change the partner's mark when two left ends or two right ends join. The brackets then match the wrong pieces.

**When only the shape of connections matters, store the frontier as brackets and count events as they happen.**

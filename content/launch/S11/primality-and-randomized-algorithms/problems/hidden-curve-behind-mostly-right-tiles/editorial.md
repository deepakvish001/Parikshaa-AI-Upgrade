## Problem

**Recover a quadratic modulo a prime that most of the given points follow.**

```text
Input   Output
5       2 3 5
9 100
1 10
2 19
3 32
4 49
```

2x² + 3x + 5 gives 10, 19, 32 and 49 at 1 to 4. At 9 it gives 194, not 100. Four tiles of five follow it, which is enough.

## Understand The Problem

- Positions are different, so three tiles always give exactly one rule with these degrees.
- The right rule fits at least floor(n/2)+2 tiles.
- Two different rules share at most 2 positions, so only one rule can fit that many.

> **Note:** The wrong tiles may be arranged on purpose, at the start of the list or on a second rule.

## Coming Up With The Solution

### Example 1: a decoy

Take 7 tiles: five follow y = x, and two follow y = x + 100. The need is floor(7/2)+2 = 5. A triple with one decoy gives a curve that fits about three tiles and is rejected. A triple of right tiles gives y = x, which fits five and is accepted.

**Why this example?** It shows why the count, and not the triple itself, decides.

### Brute force

Try every triple of tiles and count the agreeing tiles. That is n^3 triples times n tiles.

### Optimal

A quadratic is fixed by three points. Pick three tiles at random, build the rule with divided differences and modular inverses, and count the tiles it fits. If at least floor(n/2)+2 fit, it must be the answer, since another rule could share only two positions with it. More than half of the tiles are right, so three random ones are all right with chance about 1/8. About 8 tries are expected, each costing one pass.

## Writing The Solution

Read the input, call `findRule`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hidden-curve-behind-mostly-rig-run]]

The time complexity is O(n) expected and the extra space is O(n).

Common mistake: taking a fixed group, such as the first three tiles. The input can make any fixed choice wrong.

**When most of the data is right, a small random sample usually is all right.**

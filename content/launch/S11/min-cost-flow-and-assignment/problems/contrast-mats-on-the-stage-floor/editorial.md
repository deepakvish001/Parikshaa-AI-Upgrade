## Problem

**Lay exactly k mats on the grid so that the total contrast is as large as possible.**

```text
Input     Output
2 4 4     32
9 9 1 1
1 1 9 9
```

Each upright pair is a 9 over a 1 or the other way round, so four upright mats score 8 each, 32 in all.

## Understand The Problem

- A mat is a pair of tiles that share a side.
- The score belongs to the pair, not to one tile.
- Exactly k mats are needed, so -1 means that k is above half the tiles.

> **Note:** A grid can be coloured like a chess board, and then no two tiles of one colour touch.

## Coming Up With The Solution

### Example 1: a line of four tiles

Take brightness 0, 6, 16, 10 and two mats. The middle pair scores 10, the largest. But then only the end tiles are left and they do not touch. The two outer mats score 6 and 6, total 12. The second path of the flow undoes the middle mat to reach this.

**Why this example?** The best single mat is not part of the best two, so choices must be reversible.

### Brute force

Go tile by tile and try no mat, a mat to the right or a mat downwards. On a 10 by 10 floor this is hopeless.

### Optimal

Connect the source to every black tile and every white tile to the sink, all with capacity 1. Connect each black tile to its white neighbours with cost minus the contrast. After i cheapest augmenting paths, the flow is the best set of i mats. So add exactly k paths. A grid with r times c tiles always has room for r * c / 2 mats, and no more.

## Writing The Solution

Read the input, call `bestMats`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:contrast-mats-on-the-stage-flo-run]]

The time complexity is O(k · V · E) with V, E the size of the grid graph and the extra space is O(r · c).

Common mistake: laying the largest contrast first, or treating even rows as one colour.

**Exactly k pairs on a grid means k augmentations on the two colours.**

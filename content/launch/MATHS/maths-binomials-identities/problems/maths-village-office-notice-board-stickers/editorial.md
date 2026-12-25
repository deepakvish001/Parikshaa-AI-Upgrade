## Problem

**Count the patterns of m stickers on an n by n board, up to turns, and also flips for glass.**

```text
Input   Output
2       2
2 2 0   8
3 2 1
```

A 2 by 2 wooden board with 2 stickers: the 6 sets fall into 4 side-by-side pairs and 2 diagonal pairs, so 2 patterns.

## Understand The Problem

- Turns are always allowed, mirrors only when `g = 1`.
- A pattern is one whole group of sets that the moves join.
- `m = 0` gives 1.

> **Note:** Listing sets is possible only for boards up to 4 by 4.

## Coming Up With The Solution

### Example 1: one sticker on a 3 by 3 board

Take n = 3, m = 1, wooden. No move fixes all 9 sets. The half turn fixes only the centre: 1. Each quarter turn fixes 1. The sum is 9 + 1 + 1 + 1 = 12, and 12 / 4 = 3: corner, edge, centre.

**Why this example?** It shows the centre cell of an odd board at work.

### Brute force

Write every set of m cells, turn and flip it, and keep the smallest form. It is hopeless beyond tiny boards.

### Optimal

Burnside: average the fixed patterns over the moves. A move leaves a pattern alone when each of its cycles is fully filled or empty. Each move here has f single cells and cycles of one length L, so choose c stickers on single cells and (m - c)/L whole cycles.

## Writing The Solution

Read the input, call `boardPatterns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-village-office-notice-bo-run]]

The time complexity is O(n² + t · n) and the extra space is O(n²).

Common mistake: giving diagonal mirrors the fixed cells of straight mirrors, or forgetting the centre of an odd board.

**List the cycle shapes of each move, then add binomials.**

## Problem

**Flip strips of `a` lamps in rows and `b` lamps in columns, and find the fewest lamps that can stay lit.**

```text
Input     Output
3 4 3 2   1
0100
1001
1111
```

Folded by row modulo 2 and column modulo 3, the board becomes `001` and `000`: all other lit lamps cancel. One lamp stays, and no choice of lines clears it.

## Understand The Problem

- A strip that shifts by one step changes only two lamps, `a` or `b` apart.
- So a lit lamp can jump by `a` along the row and by `b` along the column.
- Two lamps on the same folded place cancel.

> **Note:** The fold loses nothing. Each folded lamp can sit on one real lamp, and each real strip is one full folded line.

## Coming Up With The Solution

### Example 1: a board that cancels fully

Take the rows `1100110` and `0000000` with `a = 4` and `b = 2`. The lit columns 1, 2, 5 and 6 fold to 1, 2, 1 and 2. Equal places cancel, so the folded board is dark and the answer is 0.

**Why this example?** It shows that far lamps kill each other, so counting lit lamps on the real board says little.

### Brute force

Visit every board that the buttons can reach. Even a 5 by 5 board can have 33 million of them.

### Optimal

Fold the board to `b` by `a`. Now a button flips a whole row or column. Pick the shorter side and try all `2^16` sets of flipped lines. For a fixed set, each line of the other side is free: it costs the smaller of its lit and dark counts. Add these and keep the minimum.

## Writing The Solution

Read the input, call `fewestLit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:toy-lamp-board-strip-buttons-run]]

The time complexity is O(R · C + 2^min(a, b) · max(a, b)) and the extra space is O(R · C + 2^min(a, b)).

Common mistake: flipping a line only while it helps. A row and a column flipped together may help when each alone does not.

**Find what a pair of moves does, and a huge board shrinks to a tiny one.**

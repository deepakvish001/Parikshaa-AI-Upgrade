## Problem

**How do several walkers move through one changing orchard without disturbing each other?**

```text
Input    Output
2 2 7    1
1 2      2
3 4      1
new      4
next 1   2 7
new
next 1
next 2
peek 1
rest 1
```

Walker 1 gives 1 and 2, walker 2 starts again at 1. Walker 1 then turns into row 2 from the right, so `peek` shows 4 and `rest` counts 4 and 3.

## Understand The Problem

- The orchard holds only the list; every position belongs to a walker.
- Nothing is copied, so later changes are visible.

> **Note:** `peek` must not move and must not finish the walker.

## Coming Up With The Solution

### Example 1: a row that arrives late

One row `6`, one walker. `next` gives 6. `peek` gives `-1`, but the walker is not finished, so after `row 2` it gives 2. If instead `next` had printed `stop` first, the flag would be set and the new row would not count.

**Why this example?** it is the one rule that a plain index forgets.

### Brute force

Keep for each walker the number of trees passed and compute row and column from it. It is also fast; the slow idea is to build the whole snake path on every look.

### Optimal

`Orchard.__iter__` returns a new walker. The walker stores row, column and a flag. `peek` reads one cell, mirrored in odd row positions. `__next__` asks `peek`; on `-1` it sets the flag and raises, else it moves one place and goes to the next row at the end.

## Writing The Solution

Make one `Orchard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q + total trees) and the extra space is O(walkers).

Common mistake: making the orchard itself the iterator, so that `zip(orchard, orchard)` shares one position.

**The collection makes walkers; a walker remembers its own place.**

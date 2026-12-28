## Problem

**Cut the rows, in the given order, into batches of `size`, and keep or drop the short one at the end.**

```text
Input       Output
1           3
5 2 2 1     2 4.000000 40.000000 6.000000 9.000000
1 10        2 1.500000 15.000000 7.000000 1.000000
2 20        1 4.000000 40.000000 4.000000 4.000000
3 30
4 40
5 50
7 1 9 4 6
4 2 0 1 3
```

The order is 4, 2, 0, 1, 3 and a batch holds 2 rows. So the batches are rows 4 and 2, then 0 and 1, and row 3 is left alone.

## Understand The Problem

- `order` holds row numbers, not places: row `order[0]` is the first to be used.
- A row and its target must stay together in every batch.
- With `keep_last` false, a full last batch still stays. Only a short one goes.

> **Note:** People drop the short batch when one odd step with a very noisy slope would hurt, and keep it when every row must be seen, as in validation. A new mixed order in the next round gives the dropped rows another chance.

## Coming Up With The Solution

### Example 1: seven pots, three on a shelf

The order is 5, 1, 6, 0, 3, 2, 4 and `size` is 3. The starts are 0, 3 and 6. Start 0 takes 5, 1, 6. Start 3 takes 0, 3, 2. Start 6 finds only 4. If the leftover is dropped, the end is 7 - 1 = 6, so start 6 is never used.

**Why this example?** It shows that dropping needs no special case: only the end moves.

### Brute force

Put the rows one by one on an open shelf and close the shelf when it is full. It is right, but it copies single rows in slow Python.

### Optimal

Walk over the starts 0, `size`, `2 * size` and so on. Cut a piece of `order` at each start and read `x` and `y` with that same piece. A slice that runs past the end simply gets shorter. To drop the leftover, stop at `n - n % size`.

## Writing The Solution

Read the input, call `kiln_loads`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * d) and the extra space is O(n * d).

Common mistake: Mixing `x` and leaving `y` in its old order. The program runs, the loss even falls a little, and the model learns nonsense.

**One piece of the order serves both the rows and their targets.**

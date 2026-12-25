## Problem

**How do you make a block of just the right size, fill it backwards and return it?**

```text
Input        Output
2            35 20 10
3 10 20 35   1 0
0            empty
             0 0
```

The first day has prices 10, 20, 35, so the board reads 35 20 10 and one block is held until it is closed. The second day needs no block at all.

## Understand The Problem

- The size of the board is known only after reading the day.
- The second line of each day shows the count with the board up and after closing it.

> **Note:** a day with no items must not take a block.

## Coming Up With The Solution

### Example 1: a board of four prices

Take prices 4, 8, 6, 2. Four integers need `4 * sizeof(int)` bytes, so `take` gets that number. Position 0 receives the price at position 3, which is 2. Then 6, 8 and 4 follow. The driver prints the board and reads the count, which is 1. `close_board` hands the block to `give_back` and the count is 0 again.

**Why this example?** it shows the whole life of a block: asked, filled, read, returned.

### Brute force

A fixed array of 1000 places would also hold any day. It wastes room on small days, and it cannot help when you do not know the largest size in advance.

### Optimal

`malloc` gives a block of the number of bytes you ask for, here through `take`. Multiply the count by `sizeof *board` so that the size is right for the type. The pointer behaves like an array, so fill `board[i]` with `price[n - 1 - i]`. The block stays alive after the function returns, so the caller can use it. When the board is closed, `give_back` frees it. A block that is never freed is a leak.

## Writing The Solution

Read the input, call `make_board`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) a day and the extra space is O(n).

Common mistake: asking for `n` bytes and not `n` integers, or forgetting to return the block at night.

**Every block you take needs exactly one give back.**

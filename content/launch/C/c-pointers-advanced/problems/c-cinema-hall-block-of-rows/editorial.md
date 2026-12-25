## Problem

**Which `h` neighbouring rows score most in the given columns, and how do you sum rows chosen by hand?**

```text
Input             Output
3 2               2 22
1 1 0 0 0 0 0 0   4
2 2 0 0 0 0 0 0
9 9 0 0 0 0 0 0
1 2 1 2
2 1 1 2 2
```

In columns 1 and 2 the rows are worth 2, 4 and 18. Blocks of two rows are worth 6 and 22, so row 2 is the answer. The second query adds row 2 alone.

## Understand The Problem

- `hall` is one solid block of memory, so `hall + t` is the address of row `t`.
- `picked` is a table of separate pointers; its entries can point to any rows, in any order.
- A total can pass 2000 million, so it needs `long long`.

> **Note:** a 2-D array is not an `int **`: it holds no pointers, only the numbers row after row.

## Coming Up With The Solution

### Example 1: a block sliding over five rows

In one column the rows are 4, -1, 3, 5, -2 and `h` is 3. The first block is 4 - 1 + 3 = 6. Moving down, 5 enters and 4 leaves: 7. Moving again, -2 enters and -1 leaves: 6. The largest is 7, so the pointer to the second row is returned.

**Why this example?** the winner is in the middle, and each move needed only two rows.

### Brute force

Sum all `h` rows again for every first row. With 12000 rows, `h` near 6000 and 1000 queries this is about five hundred billion additions.

### Optimal

Neighbouring blocks share all but two rows. Sum the first block, then for each next `top = hall + t` add the row `top[h - 1]` and subtract `top[-1]`, the row just left behind. Keep the pointer of the first strictly larger total. Each query then costs about `rows * w` steps. For chosen rows, `picked[i]` is an `int *`, so `picked[i][c]` reaches the seat.

## Writing The Solution

Read the input, call `best_block`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * rows * w) and the extra space is O(1).

Common mistake: starting the best total at 0; a hall with only bad seats then reports the wrong block.

**`int (*)[COLS]` walks row by row; `int **` follows stored pointers.**

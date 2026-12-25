## Problem

**How do you build a seating grid in which every row is its own block and can be moved or replaced alone?**

```text
Input     Output
2 3 4     5
1 0 2 7   5 0 0
1 1 0 5   0 0 7
2 0 1
4 0
```

The 7 goes to the last seat of row 0 and the 5 to the first seat of row 1. The swap exchanges the rows, so row 0 now totals 5 and row 1 holds the 7.

## Understand The Problem

- `seats[i]` is a pointer to the first seat of row `i`, and `seats[i][j]` is one seat.
- The program frees single rows itself, so each row must come from its own `calloc`.

> **Note:** a single block cut into rows would break as soon as one row is freed.

## Coming Up With The Solution

### Example 1: a swap of two short rows

Take rows holding `1 2` and `8 9`. The array holds two addresses, one for each row. Swapping stores the old first address in a temporary, moves the second address into place 0 and puts the temporary into place 1. Now `seats[0]` reaches `8 9` and `seats[1]` reaches `1 2`. No seat was copied.

**Why this example?** it shows that a row moves by moving one pointer.

### Brute force

Exchange the two rows seat by seat with a temporary `int`. The seats come out right, but every swap costs `c` steps although two pointers would do.

### Optimal

First allocate `r` pointers. Then loop and give each pointer a row of `c` zeros with `calloc`. To swap rows, swap the pointers. To total a row, walk its `c` seats. To free, walk the pointer array and free each row, and only after that free the array, because once the array is gone the row addresses are lost.

## Writing The Solution

Read the input, call `make_seats`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r * c + q * c) and the extra space is O(r * c).

Common mistake: freeing only the pointer array, which leaves every row allocated for ever.

**Allocate from the outside in, and free from the inside out.**

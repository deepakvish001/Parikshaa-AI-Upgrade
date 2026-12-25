## Problem

**How do you keep one block per parcel and return each exactly once?**

```text
Input    Output
3 4      1 50
1 1 50   2 80
1 2 30   1 50
3 1 2    1 50
2 1      0 0
```

Places 1 and 2 get parcels. The move returns the block of place 2 and gives it the pointer of place 1, which becomes `NULL`. The last remove finds nothing.

## Understand The Problem

- A place is empty exactly when its pointer is `NULL`.
- The last line must be `0 0`: nothing held and nothing returned twice.

> **Note:** `give_back(NULL)` is safe, like `free(NULL)`.

## Coming Up With The Solution

### Example 1: put, move, remove

Put a parcel of 12 at place 3, then move it to place 1. The pointer is copied to `slot[1]` and `slot[3]` is set to `NULL`, so one block exists and one place owns it. Removing place 3 now does nothing. Removing place 1 returns the block.

**Why this example?** it shows that a move changes the owner, not the number of blocks.

### Brute force

On a move, take a new block at the target, copy the price and return the old one. It works, but takes and returns blocks that are not needed.

### Optimal

Write `remove_parcel` first: return the block, then set the place to `NULL`. `put_parcel` calls it before taking a new block, so an old parcel is not lost. A move first checks that `a` differs from `b` and is not empty, then empties `b`, hands the pointer over and clears `a`. Closing is `remove_parcel` for every place.

## Writing The Solution

Read the input, call `put_parcel`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * m) and the extra space is O(m).

Common mistake: keeping the pointer after returning it, so two returns happen later, or overwriting a pointer and losing its block.

**One block, one owner, one free.**

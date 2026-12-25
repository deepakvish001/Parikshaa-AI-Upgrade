## Problem

**How can a function swap two numbers when it sees only their addresses?**

```text
Input         Output
4 2           33 44 11 22
11 22 33 44
1 3
2 4
```

The row is 11 22 33 44. Swapping stalls 1 and 3 gives 33 22 11 44, and swapping stalls 2 and 4 gives 33 44 11 22.

## Understand The Problem

- `&stall[i]` is the address of one element of the array.
- The function changes the elements themselves through `*a` and `*b`.
- `a` and `b` may hold the same address.

> **Note:** swapping a stall with itself must leave its tag as it was.

## Coming Up With The Solution

### Example 1: one stall named twice

Let both pointers lead to a cell that holds 6. `keep` becomes 6. `*a = *b` writes 6 over 6. `*b = keep` writes 6 again. The cell still holds 6. With two different cells holding 3 and 8, `keep` is 3, the first cell becomes 8 and the second 3.

**Why this example?** the same three lines work for one cell and for two.

### Brute force

A function `swap(int x, int y)` swaps only its own copies, so the row never changes. Swapping inside `main` would work, but the task is the function.

### Optimal

Three steps: save `*a` in `keep`, copy `*b` into `*a`, copy `keep` into `*b`. Without the saved value the second assignment would read the number that was just written. Each order costs constant time, so the whole program costs `n + q` steps. Clever tricks with `^` or with plus and minus avoid the third variable but break when both pointers name one cell, and plus and minus can also overflow.

## Writing The Solution

Read the input, call `exchange`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: writing `*a = *b; *b = *a;`, which leaves the same number in both stalls.

**Save one value first, and the swap cannot lose it.**

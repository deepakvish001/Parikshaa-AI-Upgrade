## Problem

**How can two thick registers change places quickly, with safe access to their pages?**

```text
Input    Output
3 5      13
1 2 3    7
7 8 9    9 13
2 3 10   NO
1        7 1
3 3
2 4 5
3 1
```

Page 3 gets 10 more and becomes 13. The swap puts the second register on the desk, so page 1 shows 7, and the 13 is now seen on the cupboard side. Page 4 does not exist.

## Understand The Problem

- A register is known to `main` only by its pointer.
- A page number can be far outside 1 to `m`.

> **Note:** `add_to` takes the amount as `const int *`, so it can read it but not change it.

## Coming Up With The Solution

### Example 1: two swaps in a row

Let the desk pointer be at register P and the cupboard pointer at register Q. `swap_books` saves P, writes Q into `*desk`, then writes the saved P into `*cupboard`. A second call does the same and brings P back. Each call is three assignments.

**Why this example?** the number of pages never appears in the work.

### Brute force

Swap the numbers page by page. The output is right, but 150000 swaps of 100000 pages are fifteen billion moves, far too slow.

### Optimal

The two arrays can stay where they are; only the names for them change. Pass `&desk` and `&cupboard`, and exchange `*desk` with `*cupboard` using an `int *` temporary. `page_of` checks `i < 1 || i > m` before it forms `book + (i - 1)`, so no pointer ever leaves the array. `add_to` tests for NULL first. Every command then takes constant time.

## Writing The Solution

Read the input, call `swap_books`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q + m) and the extra space is O(1).

Common mistake: writing `*desk = *cupboard; *cupboard = *desk;`, which leaves both pointers on one register.

**When only the roles change, swap the pointers and leave the data.**

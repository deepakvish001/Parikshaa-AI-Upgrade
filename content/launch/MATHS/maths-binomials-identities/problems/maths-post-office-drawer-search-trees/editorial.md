## Problem

**Count the search trees on 1..n in which the search for `pd` opens exactly the given drawers.**

```text
Input   Output
8 3     5
5 2 3
```

Leaving 5 to the left frees numbers 6 to 8, which form 5 trees. The other free blocks have one number each, so the answer is 5.

## Understand The Problem

- The path fixes which drawers are above which, but says nothing about the other numbers.
- A turn to the left means every later number is smaller.
- If some number breaks an earlier turn, the answer is `0`.

> **Note:** The number of search trees on m different numbers depends only on m. It is the Catalan number `C(2m, m) / (m + 1)`, and for m = 0 it is 1.

## Coming Up With The Solution

### Example 1: a short path with one turn

Take n = 6 and the path 4, 2. At 4 the clerk goes left, so 5 and 6 form a free tree: 2 shapes. At 2, the wanted drawer, the left side holds 1 (1 shape) and the right side holds 3 (1 shape). The answer is 2.

**Why this example?** It shows both kinds of free block: the side left behind and the two sides under the target.

### Brute force

Build every tree on n numbers and search in each. The number of trees grows about 4 times with each new number, so this stops near n = 15.

### Optimal

Keep a window `(lo, hi)`. Each drawer on the path must lie strictly inside it. If the next number is smaller, the numbers between this drawer and `hi` are cut off: they must all hang on its right and can take any shape. Then set `hi` to the drawer. The other turn is the same on the left. At the last drawer both blocks are free. The blocks do not share numbers, so their choices multiply. Factorials and inverse factorials give each Catalan number at once.

## Writing The Solution

Read the input, call `countCabinets`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-post-office-drawer-searc-run]]

The time complexity is O(n + d) and the extra space is O(n).

Common mistake: forgetting the two blocks under the wanted drawer, or skipping the window check.

**A search path splits the other numbers into independent blocks, one Catalan number each.**

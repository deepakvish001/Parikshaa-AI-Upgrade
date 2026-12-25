## Problem

**How do you list the rows of a name table in alphabetical order while the table stays untouched?**

```text
Input   Output
3       2 3 1
ravi
anu
meena
```

The smallest name is in register number 2, then number 3, then number 1. Only the list of addresses is in that order; the register is as before.

## Understand The Problem

- `order[i]` is the address of a row, so the register number follows from the address.
- The rows of `reg` lie in order in memory: a later row has a bigger address.

> **Note:** copying or sorting the names inside `reg` changes the register, and the printed numbers then come out wrong.

## Coming Up With The Solution

### Example 1: two equal names

Take rows `om`, `dev`, `om`. The pointers start as rows 0, 1, 2. `dev` is smallest, so row 1 goes first. Rows 0 and 2 hold the same text, so `strcmp` says `0` and the addresses decide: row 2 is newer and has the bigger address, so it goes next. The answer is `2 3 1`.

**Why this example?** it shows both rules, the names and then the tie.

### Brute force

Choose the smallest remaining name `n` times, or swap neighbours until nothing moves. Both need about `n * n / 2` comparisons, near 800000000 for 40000 names.

### Optimal

Fill `order[i] = reg[i]` and call `qsort` on `order`, with element size `sizeof order[0]`. The comparator is given `const void *` pointers to two elements of `order`, so each must be read as `const char *const *` and then followed once to reach the name. Compare with `strcmp`; if it gives `0`, the bigger address goes first. This costs `O(n log n)`.

## Writing The Solution

Read the input, call `make_order`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: casting the argument of the comparator straight to `const char *` and comparing the bytes of an address. Another one is leaving ties to `qsort`, which promises no order for equal elements.

**Sort the addresses, not the data, and say how ties are decided.**

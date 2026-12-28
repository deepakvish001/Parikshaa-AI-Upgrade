## Problem

**Put the children in a random order so that each name keeps its own row of marks.**

```text
Input         Output
1             Kabir 40 38
4 2 4         Asha 90 81
Asha 90 81    Ravi 72 60
Ravi 72 60    Meena 55 70
Meena 55 70
Kabir 40 38
```

The order is 3 0 1 2. Place 0 takes old row 3, which is Kabir with 40 and 38. Places 1, 2 and 3 take old rows 0, 1 and 2, so the other three only move one place down.

## Understand The Problem

- `order[i]` is an **old** row number. It says who comes to place `i`.
- `names` has one axis and `marks` has two, but the row number means the same child in both.
- Two children may share a name, so a name cannot be used to find the row.

> **Note:** Before a model learns, its rows are nearly always shuffled. If the answers do not move with the rows, the model learns nonsense, and the program still runs without an error.

## Coming Up With The Solution

### Example 1: three chairs

Names Asha, Ravi, Meena with marks 9, 5, 7 and order 2 0 1. Place 0 takes old row 2: Meena 7. Place 1 takes old row 0: Asha 9. Place 2 takes old row 1: Ravi 5. The new names are Meena, Asha, Ravi and the new marks are 7, 9, 5.

**Why this example?** Each child can be checked by eye: the pairs are the same as before, only the places are new.

### Brute force

Keep the name and the marks of a child in one list, then copy these lists in the given order. Nothing can come apart, but it is a Python loop over all rows.

### Optimal

Make the permutation once and keep it in `order`. Then index both arrays with it. An array of row numbers picks whole rows from the table and single names from the list, in the same order. Indexing makes new arrays, so the inputs stay as they were.

## Writing The Solution

Read the input, call `shuffle_together`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d) and the extra space is O(n d).

Common mistake: Asking the generator for a new permutation for the marks. The generator goes on and gives another order, so Asha may get the marks of Kabir.

**One order for everything that belongs together.**

## Problem

**How do you swap a stretch of a list for another set of any size, inside the same list?**

```text
Input       Output
4 2         4 15
5 6 7 8     4 16
2 3 2 1 1   5 1 1 9
4 4 1 9
```

In sample 1 the codes `6 7` at positions 2 and 3 become `1 1`, so the row is `5 1 1 8`, and then the `8` becomes `9`.

## Understand The Problem

- Positions start at `1`, list indexes start at `0`.
- The row may grow, shrink or stay the same length.

> **Note:** `end = start - 1` gives an empty slice, so nothing is removed.

## Coming Up With The Solution

### Example 1: adding without removing

Take the row `3 3 3`. With `start = 3`, `end = 2` and new set `8`, the slice `row[2:2]` is empty. Assigning `[8]` to it gives `3 3 8 3`. Next, `start = 1`, `end = 2` and an empty new set give `row[0:2] = []`, and `8 3` remains.

**Why this example?** one line handles both inserting and deleting.

### Brute force

Pop the old lanterns one by one and insert the new ones one by one. It is correct, but each step shifts the rest of the list, and the positions are easy to get wrong.

### Optimal

A slice on the left side of `=` names a stretch of the same list. Position `start` is index `start - 1`. A slice stops before its second index, and the index of position `end` is `end - 1`, so the second index is exactly `end`. So `row[start - 1:end] = new` removes the stretch and puts `new` there, whatever the two lengths are.

## Writing The Solution

Read the input, call `replace_part`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(n).

Common mistake: writing `row = row[:start - 1] + new + row[end:]`. It builds a new list under a local name, and the caller keeps the old row.

**Assigning to a slice changes the list; assigning to the name does not.**

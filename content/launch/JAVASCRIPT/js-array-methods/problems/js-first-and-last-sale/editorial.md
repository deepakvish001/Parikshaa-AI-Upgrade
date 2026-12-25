## Problem

**How do you get the oldest sale of an item as an object and the newest one as an index?**

```text
Input    Output
3 2      2 2 2
pen 5    never
soap 2
pen 1
soap
milk
```

For `soap` the only sale is record 2 with quantity 2, so both ends are there. No record names `milk`, so the line is `never`.

## Understand The Problem

- A record with quantity 0 is skipped by both searches.
- `first` must be the very object in the array, and `last` counts from 0.

> **Note:** the array must stay in its order for the next question.

## Coming Up With The Solution

### Example 1: an empty record at the end

Take `gum 2`, `gum 5`, `gum 0`. The test is true for the first two records. `find` returns the object `gum 2`. `findLastIndex` starts at the back, rejects the zero record and returns 1. The program prints 1, 2 and 2.

**Why this example?** the newest record is not a sale.

### Brute force

Loop over all records, remember the first match once and keep replacing the last match. It is correct and costs one full pass for each question, at most a million steps here.

### Optimal

Write the test once: the same name and a quantity above 0. `find` walks from the front and returns the item itself, or `undefined`, which `?? null` turns into `null`. `findLastIndex` walks from the back and returns an index, or -1. Neither of them copies or reorders the array.

## Writing The Solution

Read the input, call `lookUp`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(1).

Common mistake: writing `findLastIndex(sold) || -1`, which throws away a sale that sits at index 0.

**`find` gives the item, `findIndex` and `findLastIndex` give the place.**

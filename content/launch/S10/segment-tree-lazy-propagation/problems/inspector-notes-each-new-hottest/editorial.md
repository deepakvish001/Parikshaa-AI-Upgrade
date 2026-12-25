## Problem

**After range additions, count how many transformers of a walk are hotter than all before them.**

```text
Input       Output
5 5         3
3 1 4 4 6   3
2 1 5       1
1 2 3 5
2 1 5
1 1 1 10
2 1 5
```

The three walks give 3, 3 and 1. In the last one the first transformer is so hot that no later one beats it.

## Understand The Problem

- Only strictly hotter counts.
- Each walk starts with nothing seen, so its first transformer is always written.
- An addition to a whole block keeps the order inside the block.

> **Note:** The count of a block depends on the value that came before it, so it cannot be a single fixed number.

## Coming Up With The Solution

### Example 1: a block of four

Take 2, 5, 3, 8. After a bar of 4, the left half 2, 5 does beat the bar, so we count it (only 5) and add what the right half gave after 5, which is 8: two in all. With a bar of 6 the left half never beats it, so only the right half counts: 8, one.

**Why this example?** It shows both branches of the question "how many beat T".

### Brute force

Walk the range for every question. With 30000 transformers and 30000 events this is about 900 million steps.

### Optimal

Each node stores its maximum and `right`: the records of the right child after the left maximum. To count records above `T` in a node: if its maximum is not above `T`, none. If the left maximum is not above `T`, go right. Otherwise count in the left child and add `right`. This takes O(log n). A change on a part of a node recomputes `right` with one such call. A walk visits the whole blocks in order, carrying the hottest so far.

## Writing The Solution

Read the input, call `notedCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:inspector-notes-each-new-hotte-run]]

The time complexity is O((n + q) log² n) and the extra space is O(n).

Common mistake: storing the number of records of the whole block and adding the two halves. The right half's records must beat the left maximum.

**If a node's answer depends on what came before, let it answer "for a given bar" by going into one child.**

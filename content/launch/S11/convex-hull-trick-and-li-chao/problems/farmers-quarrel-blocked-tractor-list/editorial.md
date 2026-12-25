## Problem

**For each farmer find the cheapest tractor that is not on his list.**

```text
Input         Output
4 4           25 27 110 -1
10 5
30 2
0 9
50 1
3 0
3 1 1
20 2 2 4
7 4 1 2 3 4
```

With no list, farmer 1 takes the cheapest of all. Farmer 3 may only use tractors 1 and 3. Farmer 4 refused all four.

## Understand The Problem

- A list may be empty or may hold every tractor.
- It is not sorted.
- The lengths of all lists together are at most 40000.

> **Note:** The lists are short in total, though one list can be long.

## Coming Up With The Solution

### Example 1: two gaps

Take 7 tractors and the list 5, 2. Sorted it is 2, 5. The allowed blocks are 1 to 1, 3 to 4, and 6 to 7. The answer is the cheapest of the three block answers.

**Why this example?** A short list of bad items turns into a few good ranges, and a range is easy for a tree.

### Brute force

For every farmer look at all other tractors. That is up to 600 million steps.

### Optimal

A list of `c` numbers leaves at most `c + 1` blocks, so there are at most `q + 40000` range questions. A range is covered by about `2 log n` segment tree nodes. Each node keeps the lower envelope of its tractors, built from the largest rate to the smallest; of equal rates only the smallest fee stays. Answer farmers by increasing `h`. The best line of an envelope then only moves towards smaller rates, so a pointer never goes back.

## Writing The Solution

Read the input, call `cheapestAllowed`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:farmers-quarrel-blocked-tracto-run]]

The time complexity is O((n + Q) log n), where Q = q + total list length, plus sorting and the extra space is O(n log n).

Common mistake: forgetting to sort the list before cutting the blocks, or forgetting the block after the last listed tractor.

**A few forbidden items means a few allowed ranges.**

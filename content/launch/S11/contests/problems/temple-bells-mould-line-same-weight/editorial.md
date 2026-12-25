## Problem

**For each order, find the cheapest way to give all bells on a tree path the same weight.**

```text
Input     Output
4 2       12
5 9 2 8   0
1 1 2
4 3 1 3
2 2 5 5
```

In sample 1 the first line has weights 8, 9, 5, 2 and filing costs three times as much as adding, so T = 8 and the cost is 12. The second line is one bell, so it costs 0.

## Understand The Problem

- Every order starts from the original weights.
- Adding and filing have different prices.
- The path includes the mould where the two sides meet.

> **Note:** Only the cost is asked, so when several T work, any of them will do.

## Coming Up With The Solution

### Example 1: a short line with uneven prices

Take weights 2, 6, 10 with a = 1 and b = 3. The rank is ceil(3·3/4) = 3, so T = 10: adding 8 + 4 costs 12. With T = 6 it costs 4 for adding and 12 for filing, 16.

**Why this example?** It shows that the best T is not the middle weight when the prices differ.

### Brute force

Collect the path and try every weight on it as T. A path of 20000 bells and 20000 orders makes this far too slow.

### Optimal

Raising T by one adds a for each bell at or below T and saves b for each bell above it. It stops paying when the number of bells at or below T reaches m·b/(a+b), so T is that rank. Persistent count-and-sum trees on the root paths give the rank, and the count and sum below it, in one walk down.

## Writing The Solution

Read the input, call `recastCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:temple-bells-mould-line-same-w-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: Using the middle weight, or counting the meeting mould twice or not at all.

**With two different prices the median becomes a weighted rank.**

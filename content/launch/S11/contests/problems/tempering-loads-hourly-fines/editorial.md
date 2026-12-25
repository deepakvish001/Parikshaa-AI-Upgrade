## Problem

**Split the tools into at most k loads so that the sum of (size × total fine) is smallest.**

```text
Input     Output
4 2       14
5 1 1 1
```

With two furnaces the tool with fine 5 sits alone, and the three tools with fine 1 share. That gives 5 + 9 = 14.

## Understand The Problem

- A tool pays its fine times the size of its load.
- Tools may be taken in any order, so the input order means nothing.
- An empty furnace costs nothing, and using one more never hurts.

> **Note:** Swapping two tools between two loads changes the total by (difference of sizes) × (difference of fines).

## Coming Up With The Solution

### Example 1: two loads by hand

Take fines 2, 3, 4, 20 and two furnaces. Alone and three together costs 20 + 3 · 9 = 47. Two and two costs 2 · 5 + 2 · 24 = 58. So 47 wins.

**Why this example?** The best load sizes are uneven, which shows that cutting in equal parts is wrong.

### Brute force

Try every furnace for every tool. With 20000 tools that is k to the power 20000 ways.

### Optimal

A larger fine must not sit in a larger load than a smaller fine, so after sorting each load is a block. Let `best[j]` be the cost of the first j tools. A new furnace gives `best[i] + (j − i) · (sum of tools i+1 to j)`. The extra cost of a longer block grows faster when the block starts earlier, so the best `i` never moves left as `j` grows. Solve the middle `j`, then search the left half only up to its `i`, and the right half only from it.

## Writing The Solution

Read the input, call `leastFine`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tempering-loads-hourly-fines-run]]

The time complexity is O(k · n log n) and the extra space is O(n).

Common mistake: keeping the input order, or greedily adding one best cut at a time.

**First prove the groups are blocks, then look for a cut that only moves forward.**

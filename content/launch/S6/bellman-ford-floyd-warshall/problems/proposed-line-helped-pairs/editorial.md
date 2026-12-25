## Problem

**For each proposed line, count the pairs whose loss would drop.**

```text
Input   Output
4 3 2   3
1 2 3   0
2 3 3
3 4 3
1 4 2
1 2 5
```

Today the ends of the row are 9 apart. A line of loss 2 between them helps that pair and the two pairs that are two steps apart.

## Understand The Problem

- A pair is unordered, so count `x < y` only.
- Proposals do not add up; each starts from today's grid.
- Becoming joined counts as a gain.

> **Note:** Losses are positive, so a best chain never uses the new line twice.

## Coming Up With The Solution

### Example 1: a shortcut across a row

Take substations 1, 2, 3 in a row with losses 4 and 4, and propose 1-3 with loss 5. Pair 1,3 goes from 8 to 5. Pair 1,2 could go 1, 3, 2 for 9, which is worse than 4. So only one pair gains.

**Why this example?** It shows that the new line is not useful for every pair near it.

### Brute force

Add the line, work out every loss again from scratch, and compare. That repeats the heavy work 300 times.

### Optimal

Compute today's table once. A chain that uses the new line goes from x to one end by old lines, crosses, and goes from the other end to y by old lines. So its loss is d[x][a] + w + d[b][y], or the same with a and b swapped. If either is below d[x][y], count the pair. A missing connection is just a huge number, so joining two groups needs no special case.

## Writing The Solution

Read the input, call `helpedPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:proposed-line-helped-pairs-run]]

The time complexity is O(n³ + q · n²) and the extra space is O(n²).

Common mistake: checking only one direction of the new line. Half of the helped pairs cross it the other way.

**One new edge changes all pairs in n squared time, through its two ends.**

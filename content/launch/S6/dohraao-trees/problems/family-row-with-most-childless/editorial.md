## Problem

**Find the row with the most people who have no children, taking the farthest row on a tie.**

```text
Input           Output
8               2 2
1 1 1 2 2 3 5
```

People 1, 2, 3 and 5 are parents. The others are 4 in row 1, 6 and 7 in row 2, and 8 in row 3.

## Understand The Problem

- The parent list gives each person's place in the chart.
- A person has no children when their number never appears in the parent list.
- A chart with one person gives `0 1`.

> **Note:** Only people without children are counted, so a crowded row of parents can lose to a small row.

## Coming Up With The Solution

### Example 1: a short chart with a tie

Take 6 people with parents 1, 1, 2, 3, 3. Person 4 is in row 2, and persons 5 and 6 are in row 2 as well. Everyone else is a parent, so row 2 wins with 3 people.

**Why this example?** The parents in rows 0 and 1 are not counted at all, even though row 1 has two people.

### Brute force

For each person, search the parent list for their number and climb to person 1 to get the row. With 100000 people that is about 10 billion steps.

### Optimal

Parents have smaller numbers, so `row[i] = row[parent] + 1` can be filled from 2 to n. In the same pass mark the parent. Then add 1 to the counter of the row of every unmarked person. Scan the counters and replace the best on equal values, so the farthest row stays.

## Writing The Solution

Read the input, call `busiestRow`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:family-row-with-most-childless-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using a strict greater sign in the last scan, which keeps the nearest row on a tie.

**One array for depth and one for has-child answer many questions about leaves.**

## Problem

**In a range of days, find the days that set a new record above the contract level, and sum their extra units.**

```text
Input          Output
6 4            3 13
4 7 6 9 9 12   2 15
2 1 6 5        2 12
2 3 5 0
1 2 10 0
2 1 6 5
```

With level 5 the demands 4, 7, 6, 9, 9, 12 give records 7, 9 and 12. The extra units are 2, 4 and 7, which add to 13.

## Understand The Problem

- The level `h` acts as the first record.
- An equal demand is not a new record.
- The output is the count first, then the total extra units.

> **Note:** A change to one day can create or remove many penalty days after it.

## Coming Up With The Solution

### Example 1: two halves and a limit

Take the halves 3 8 and 5 9 with level 4. The left half gives the record 8. So the right half is counted with limit 8, not 4: only 9 counts. In all 8 and 9 are penalty days, with 4 + 5 = 9 extra units.

**Why this example?** The demand 5 is above the level but hidden by the left half.

### Brute force

Read the days of the range and keep the record. A question costs up to 30000 steps, so all questions make about 9 · 10^8.

### Optimal

The left part affects the right part only through its maximum. In each node keep the maximum, and the count and sum of records that the right child adds under the left child's maximum. To count a node under a limit: if its maximum is not above the limit, nothing. If the left child's maximum is not above the limit, go right. Otherwise the right child's stored values are still right, so add them and go left. One path, so a join costs O(log n). A question runs the same walk over its covering nodes and raises the limit after each. Finally subtract `count · h`.

## Writing The Solution

Read the input, call `recordDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:record-demand-days-above-contr-run]]

The time complexity is O((n + q · log n) · log n) and the extra space is O(n).

Common mistake: storing the records of the right child counted alone. They include days below the left maximum.

**When the left side only raises a limit, store the right side's answer under that limit.**

## Problem

**After changes of single readings, count the spans inside a range where the voltage goes up.**

```text
Input       Output
5 6         2
9 7 8 5 6   2
2 1 5       0
1 4 10      3
2 1 4
2 4 5
1 1 5
2 1 5
```

The spans that rise are found by comparing each reading with the next one. A new reading at a pole changes at most the span before it and the span after it.

## Understand The Problem

- A span belongs to the pair of poles `j` and `j+1`, so there are `n-1` spans.
- A question about poles `l..r` covers spans `l` to `r-1`.
- Equal readings are not a rise.

> **Note:** With up to 10^5 questions, walking over a long range each time is too slow.

## Coming Up With The Solution

### Example 1: one dip in the middle

Take readings 6, 2, 9, 9. The spans give flags 0, 1, 0. Change pole 3 to 1: the readings are 6, 2, 1, 9 and the flags are 0, 0, 1. Only spans 2 and 3 were checked again. A question on poles 1..3 adds spans 1 and 2 and gets 0.

**Why this example?** It shows that one change can switch one flag off and another on, and that the span after r is not counted.

### Brute force

For every question compare all neighbouring readings from l to r. With n and q at 10^5 this can take about 10^10 comparisons.

### Optimal

The answer is a sum of 0/1 flags, one per span. A reading at pole i appears only in spans i-1 and i, so an update changes at most two flags. A binary indexed tree adds the difference of a flag at one position and gives any prefix sum in O(log n). The answer is prefix(r-1) minus prefix(l-1). Check that a span number lies from 1 to n-1 before you touch it.

## Writing The Solution

Read the input, call `risingJoints`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rising-voltage-joints-on-feede-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: summing the flags up to r. The span from r to r+1 has one pole outside the range.

**When a property is about neighbours, keep it on the pairs; one change touches only two of them.**

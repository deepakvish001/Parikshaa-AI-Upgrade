## Problem

**Add the ratchet charge, never below f, over days l to r.**

```text
Input       Output
5 3         23
3 6 2 8 4   21
1 4 1       13
1 3 7
3 4 5
```

The loads 3, 6, 2, 8 give charges 3, 6, 6, 8. With f = 7 days 1 to 3 cost 7. From day 3 with f = 5: 5, then 8.

## Understand The Problem

- The charge of a day depends on the start day of the question.
- `f` raises only the low days.
- The total can pass 32 bits.

> **Note:** As l moves left by one day, the new load swallows the smaller steps after it. That is a stack.

## Coming Up With The Solution

### Example 1: a tall day in the middle

Take loads 4, 2, 7, 3 from day 1: charges 4, 4, 7, 7. The stack holds days 1 and 3, with steps of 4 x 2 and 7 x 2. For r = 3 take the whole first step and one day of the second: 8 + 7 = 15. With f = 5 the first two days become 5 each and the total is 17.

**Why this example?** It shows the cut inside a step and the effect of the floor.

### Brute force

Walk all days of every question: up to 900 million steps.

### Optimal

Answer questions in order of l from n down. The stack holds l, its next greater day, and so on. Each entry is a flat step, and a running total from the bottom gives sums of whole steps. The step containing r is found by binary search on days. The ratchet only rises, so the days cheaper than f form a prefix: it ends at the first stack load above f, found by a second binary search. That prefix costs f per day.

## Writing The Solution

Read the input, call `demandBills`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ratchet-demand-charge-with-flo-run]]

The time complexity is O(n + q log n) and the extra space is O(n + q).

Common mistake: taking max of the whole total and f times the number of days. The floor works day by day.

**A running maximum is a staircase, and a monotonic stack is that staircase.**

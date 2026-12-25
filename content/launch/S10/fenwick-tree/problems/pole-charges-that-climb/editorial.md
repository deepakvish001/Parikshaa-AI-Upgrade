## Problem

**Orders add growing amounts to a range of poles; report the amount on a single pole.**

```text
Input        Output
6 7          16
1 2 5 10 3   21
2 4          0
1 4 6 1 1    18
2 5
2 1
1 1 3 5 0
2 3
```

Each answer is the sum, over the orders that cover the pole, of the first amount plus the step times the distance from l.

## Understand The Problem

- The first pole of an order gets `a`, not `a + d`.
- Poles outside `l..r` get nothing.
- Questions are asked between orders and see only earlier ones.

> **Note:** An order can cover 10^5 poles, so touching each pole is too slow.

## Coming Up With The Solution

### Example 1: one order, two questions

Order (3, 6, 8, 5) gives 8, 13, 18, 23. In formula form this is 5 times the pole number, plus 8 − 15 = −7. Pole 4 reads 5·4 − 7 = 13, and pole 6 reads 23.

**Why this example?** It shows that one negative constant and one slope describe the whole staircase.

### Brute force

Loop over the range of each order. With 10^5 long orders this is about 10^10 additions.

### Optimal

Pole i inside an order gets a + d(i − l), which is d·i + (a − d·l). The two numbers d and a − d·l are the same for every pole of the range. So add d to the range in one structure and a − d·l in a second one. Each is a binary indexed tree on differences: add at l, subtract at r+1, read by a prefix sum. A pole that is covered by many orders collects the sum of their slopes S and the sum of their constants B. The answer is S·i + B. Use 64-bit integers: totals reach about 10^14.

## Writing The Solution

Read the input, call `poleCharges`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pole-charges-that-climb-run]]

The time complexity is O(q log n) and the extra space is O(n).

Common mistake: writing d·(i − l + 1), which charges the first pole one step too much.

**A linear addition is two constant additions: one for the slope, one for the constant.**

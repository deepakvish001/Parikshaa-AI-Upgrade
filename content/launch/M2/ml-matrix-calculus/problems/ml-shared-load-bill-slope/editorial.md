## Problem

**Find the bill of each day and how fast it changes with the hours of each machine, for many days at once.**

```text
Input        Output
1            16.000000 11.000000 11.000000
2 2          12.000000 7.000000 11.000000
1.00 4.00
0.00 2.00
1.00 -1.00
1.00 2.00
3.00 0.00
```

On day 1 the slope of machine 1 is 11: 2 from its own square, 8 from its meeting with machine 2, and 1 from its plain price.

## Understand The Problem

- A row of `X` is one day, so both products multiply from the right side of `X`.
- $A_{12}$ and $A_{21}$ belong to the same pair of hours; only their sum matters to the bill.
- A machine that did not run can still have a slope that is not zero.

> **Note:** If the two prices of a pair cancel, like 6 and -6, that pair adds nothing to the bill, so it adds nothing to the slope either.

## Coming Up With The Solution

### Example 1: two machines, one day

Take prices 2, 5 in the first row and 1, 3 in the second, no `b`, and the day (1, 1). The bill is 2 + 5 + 1 + 3 = 11. The row products are 7 and 4, the column products 3 and 8. The slopes are 10 and 12.

**Why this example?** Twice the row products would say 14 and 8. The bill at (2, 1) is 23 and at (0, 1) is 3, so the slope really is 20 / 2 = 10.

### Brute force

Loop over all pairs for each bill, and again for each slope with one entry moved. For 280 days and 200 machines that is billions of steps.

### Optimal

Differentiate the double sum by $x_k$. The terms with $i = k$ give row $k$ of `A` times x, and the terms with $j = k$ give column $k$ times x. Together they are $(A + A^\top)x$, and `b` is added. For all days, multiply `X` by this sum. The bill of a day is the row of `X` times `A`, multiplied by the same row and added.

## Writing The Solution

Read the input, call `bill_and_slope`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d^2) and the extra space is O(n d).

Common mistake: Writing 2Ax from memory. It is right only for a symmetric table. The other one is taking the diagonal of a day-by-day table, which needs 3.2 GB for 20000 days.

**Every x in a product of two needs its own turn when you differentiate.**

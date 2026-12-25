## Problem

**How do you add each room's bill and unpaid amount to a table without touching the original?**

```text
Input             Output
1                 room,units,paid
3 8 20            room,units,paid,bill,due
room,units,paid   101 100 50
101,10,50         102 60 0
102,5,60          103 20 0
103,0,100
```

The rate is 8 and the fixed charge is 20, so ten units cost 100. Room 101 paid 50 and still owes 50, while the other two rooms owe nothing.

## Understand The Problem

- `rate` and `fixed` are the same for all rows of one table.
- `due` is never below zero.
- The table you were given must keep its three columns.

> **Note:** money paid extra is not a due and is not carried to another room.

## Coming Up With The Solution

### Example 1: one room short and one ahead

Let the rate be 4 and the fixed charge 10. A room with 5 units has a bill of 30. If it paid 18, the due is 12. A second room with 5 units paid 45; 30 minus 45 is negative, so its due is written as 0.

**Why this example?** it shows both sides of the zero line.

### Brute force

Walk through the rows one by one, multiply, add the charge, subtract the payment and replace a negative answer by zero. It is correct and takes one pass, but a Python loop over a table is long to write and slow on big data.

### Optimal

pandas does arithmetic on whole columns, so `df["units"] * rate + fixed` is already the full `bill` column. `assign` attaches it to a new copy of the table and leaves `df` as it was. The `due` column needs `bill`, which does not exist in `df`, so give a `lambda`: it receives the table being built. `clip(lower=0)` raises every negative number to zero and leaves the others alone. Every step touches each row once.

## Writing The Solution

Read the input, call `add_dues`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: using `abs` to get rid of the minus sign. That turns an extra payment into a debt.

**Build new columns from whole columns, and use assign when the original must stay clean.**

## Problem

**Find the bill when every fourth notebook is free.**

```text
Input   Output
10 20   160
```

10 notebooks make 2 full groups of 4 and 2 are left over. So 2 are free and 8 are paid. 8 times 20 is 160.

## Understand The Problem

- `n` is the number of notebooks and `p` is the price of one.
- Only full groups of 4 give a free notebook.
- Fewer than 4 notebooks means no discount.

> **Note:** The left over notebooks are still paid. Do not drop them.

## Coming Up With The Solution

### Example 1: a class order

Take 14 notebooks at 5 rupees. 14 divided by 4 is 3 with 2 left over. So 3 notebooks are free and 11 are paid. 11 times 5 is 55 rupees.

**Why this example?** It has full groups and also a remainder, so both parts of the rule are used.

### Brute force

Count the notebooks one at a time, and skip the price of every fourth one. It gives the right bill, but needs a loop for something a single division can tell.

### Optimal

The number of free notebooks is `n // 4`, the whole-number part of n divided by 4. The paid notebooks are `n` minus this. Multiply by `p` to get the bill. The largest bill is 375000, so a normal integer is enough.

## Writing The Solution

Read the input, call `notebookBill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:notebooks-every-fourth-one-fre-run]]

The time complexity is O(1) and the extra space is O(1).

Common mistake: multiplying the number of full groups by 3 and forgetting the rest.

**Integer division counts complete groups.**

## Problem

**Find the most joy from activities within b rupees when one activity of cost at most v may be free.**

```text
Input   Output
4 5 4   12
5 6
4 5
3 4
2 3
```

The voucher covers the cost 4 activity, and the 5 rupees pay for costs 3 and 2.

## Understand The Problem

- The voucher covers one activity only, never part of one.
- An activity dearer than v must be paid in full.
- The budget can be 0, and then only the voucher helps.

> **Note:** State: activities seen, money used, and whether the voucher is spent. Transition: skip, pay, or use the voucher. Base case: no activities give joy 0.

## Coming Up With The Solution

### Example 1: a small trip

With b = 3, v = 2 and activities (cost 3, joy 5), (cost 2, joy 4), (cost 1, joy 1): paying for the first and using the voucher on the second gives 9. That beats paying for the second and third and using the voucher on nothing better.

**Why this example?** The free choice is not the dearest activity, because the voucher cannot reach above v.

### Brute force

Three choices for every activity gives 3 to the power 200 plans, which is far too many.

### Optimal

Keep two arrays over the money: one for plans that have not used the voucher and one for plans that have. For an activity, a used plan can come from a used plan that pays its cost, or from a plain plan with the same money when the cost is at most v. A plain plan only comes from paying. Walk the money from high to low so one activity is not counted twice. This is about two million steps.

## Writing The Solution

Read the input, call `bestJoy`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:holiday-voucher-one-free-run]]

The time complexity is O(n · b) and the extra space is O(b).

Common mistake: choosing in advance which activity to make free, or updating the arrays in an order that uses an activity twice.

**A one-time power is just one more bit of state.**

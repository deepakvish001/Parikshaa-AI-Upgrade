## Problem

**How many stamps are left and how many sales were refused, when you may only use `reduce`?**

```text
Input             Output
1                 10 1
10 4 -3 -9 5 -2
```

The drawer goes 10, 7, stays 7 because 9 is too many, then 12 and 10. Exactly one sale was refused.

## Understand The Problem

- A positive number adds stamps, a negative one asks to sell.
- A refused sale changes only the count of refusals.

> **Note:** the register has no length and no index, so `reduce` is the only way in.

## Coming Up With The Solution

### Example 1: a small drawer

Start with 2 stamps and the moves `-5`, `3`, `-5`. The first value is `[2, 0]`. Selling 5 is too much, so the step returns `[2, 1]`. Adding 3 gives `[5, 1]`. Selling 5 is exactly the stock, so it is allowed and gives `[0, 1]`.

**Why this example?** it shows a refusal and a sale that empties the drawer.

### Brute force

Keep every past stock in a list and read the last entry at the end. It answers correctly but holds thousands of values for one number.

### Optimal

`reduce` calls your function once per move. It passes the value returned last time and the current move, and at the end it returns the final value. The first value `[start, 0]` sets the state before any move, and it is also the answer when there are no moves. Every step returns a new pair. Because the first value is written inside the function, each call gets a fresh one.

## Writing The Solution

Read the input, call `closeDrawer`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: keeping the first value or a counter outside the function. The first drawer looks right, and later drawers inherit its refusals.

**With `reduce`, everything you need for the next step must be in the value you return.**

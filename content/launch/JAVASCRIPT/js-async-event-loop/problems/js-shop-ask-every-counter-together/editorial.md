## Problem

**How do you ask every counter at once and still build the bill in the order of the items?**

```text
Input         Output
3             ask rice
rice 2 40 5   ask oil
oil 1 150 2   ask soap
soap 3 20 4   got oil
              got soap
              got rice
              bill: 80 150 60
              total: 290
```

The three questions go out before any answer. Oil has the smallest delay, then soap, then rice, so the `got` lines follow that order. The totals stay in item order: 80, 150, 60.

## Understand The Problem

- `ask` lines show when your code started a call.
- `got` lines show when a counter answered.
- If an `ask` appears after a `got`, your calls were not started together.

> **Note:** an answer arrives only when your code has nothing left to run.

## Coming Up With The Solution

### Example 1: a bill of two sweets

Take `ladoo` (delay 9) and `barfi` (delay 1). `map` calls the callback for `ladoo`, which calls `askPrice` and pauses at `await`. Then it does the same for `barfi`. `barfi` answers first, then `ladoo`. `Promise.all` places each value at its own position, so `ladoo` stays first in the bill.

**Why this example?** the faster counter comes second in the list, so arrival order and item order differ.

### Brute force

Write a `for` loop and `await askPrice` in it. The numbers are right, but the loop stops at each `await`, so with 2000 slow counters the waiting times add up one after another.

### Optimal

Calling an async function runs it up to its first `await` and returns a promise at once. So `items.map(async ...)` starts every question in one go. `await Promise.all(...)` then waits for all of them and returns an array matched by position. No sorting and no index bookkeeping is needed. An empty array resolves to an empty array.

## Writing The Solution

Read the input, call `fetchBill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: using `forEach` with an async callback and returning the array at once; nothing has arrived yet.

**Start first, wait once, and let `Promise.all` keep the order.**

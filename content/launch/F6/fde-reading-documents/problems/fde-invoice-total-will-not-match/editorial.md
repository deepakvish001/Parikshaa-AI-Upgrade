## Problem

**Use the sums of an invoice to find the one digit that was misread.**

```text
Input
2
{"lines": [{"qty": 40, "price": 250, "amount": 70000}, {"qty": 12, "price": 175, "amount": 2100}], "subtotal": 12100, "freight": 900, "discount": 0, "total": 13000}
{"lines": [{"qty": 2, "price": 500, "amount": 1000}], "subtotal": 1000, "freight": 140, "discount": 40, "total": 1100}

Output
{"fixes": [{"field": "amount", "line": 1, "value": 10000}], "ok": false}
{"fixes": [], "ok": true}
```

Line 1 of the first invoice is wrong by itself, and repairing its amount also repairs the subtotal, so everything fits together again.

## Understand The Problem

- A wrong amount breaks two rules, a wrong quantity only one. The full check needs to know nothing about that.
- Several fixes are normal for freight, discount and total, because only one rule ties them.
- An empty `fixes` with `ok` false is an answer too: send the page to a person.

> **Note:** The fix is a proposal. In the broker's tool the clerk sees the place on the scan and presses yes or no.

## Coming Up With The Solution

### Example 1: a small invoice of one line

7 times 30 with an amount of 270. The quantity would have to be 9, one digit away, and the subtotal of 270 agrees. The price would be 38 with a rest, so it fails. The amount 210 is one digit away, but then the subtotal 270 is wrong. One fix is left: quantity 9.

**Why this example?** It shows the three tests at work: the value the rule wants, the one digit, and the whole invoice.

### Brute force

Change each digit of each number to each other digit and check. An invoice can have more than a hundred numbers, so that is thousands of full checks for one page.

### Optimal

A number has only one value that satisfies its rule when all others are right. So there is one try for each number. Drop it if it is not exactly one digit away, put it in, run the full check, and put the old value back.

## Writing The Solution

Read the input, call `find_slip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(l^2) per case, l lines and the extra space is O(l).

Common mistake: Repairing the place where the sum fails. A subtotal that does not fit is often right, and one amount above it is wrong.

**Numbers that must agree are the cheapest proofreader you have.**

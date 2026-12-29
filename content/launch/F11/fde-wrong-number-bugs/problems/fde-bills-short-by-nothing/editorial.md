## Problem

**List exactly the bills that do not agree, and give sums the bank would sign.**

```text
Input
1
{"bills": [{"no": 201, "lines": [{"item": "bun", "qty": "2", "rate": "40.50"}, {"item": "khari", "qty": "0.500", "rate": "180"}], "paid": [{"by": "upi", "amount": "171.00"}]}, {"no": 202, "lines": [{"item": "rusk", "qty": "0.250", "rate": "99"}], "paid": [{"by": "cash", "amount": "20"}]}]}

Output
{"by": {"cash": 2000, "upi": 17100}, "due": 19600, "open": [{"no": 202, "short": 500}], "paid": 19100}
```

Halves and quarters of a rupee are exact in a float, so the broken program gets this evening right: 171.00 is paid, and 24.75 becomes 25 rupees in cash with 5 missing.

## Understand The Problem

- One paisa missing is a real difference, and less than a paisa is none.
- Rounding happens in two places: for each line to the paisa, and for cash bills to the rupee.
- `short` may be below zero: then the shop owes the customer.

> **Note:** A float holds most prices only nearly. 10.20 and 19.90 are both a hair off, and so is their sum. The hair decides an `==`.

## Coming Up With The Solution

### Example 1: three buns at 10 paise

As floats 0.10 + 0.20 is 0.30000000000000004, and the due of 0.30 is a little less. The bill is called open and its difference, cut to whole paise, is 0. In paise it is 10 + 20 = 30, and the bill is closed.

**Why this example?** It is the smallest bill that is short by nothing.

### Brute force

Use exact fractions of a rupee throughout and round only where the rules say so. It is right, and slow only for very many bills.

### Optimal

Read money as whole paise and `qty` as whole grams, from the text itself. A line is grams times paise divided by 1000, rounded with whole numbers so that a half goes up. After that there are only additions and one honest `!=`.

## Writing The Solution

Read the input, call `close_day`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case, for n lines and payments and the extra space is O(n).

Common mistake: Keeping the floats and allowing a small difference. The false alarms stop, the bill that lacks a paisa disappears too, and lines that end in half a paisa are still wrong.

**Money is counted, not measured: use whole numbers.**

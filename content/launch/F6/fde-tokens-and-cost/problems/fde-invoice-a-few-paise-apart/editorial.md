## Problem

**Make our sheet give the same paise as the vendor's invoice, by the vendor's own rules.**

```text
Input
1
{"rows": [{"model": "small", "kind": "input", "tokens": 41250, "price": "0.0225"}, {"model": "small", "kind": "output", "tokens": 9310, "price": "0.125"}, {"model": "small", "kind": "input", "tokens": 41250, "price": "0.0225"}, {"model": "small", "kind": "output", "tokens": 9310, "price": "0.125"}, {"model": "small", "kind": "input", "tokens": 41250, "price": "0.0225"}], "tax": "18"}

Output
{"lines": [{"amount": "2.78", "kind": "input", "model": "small", "price": "0.0225", "tokens": 123750}, {"amount": "2.33", "kind": "output", "model": "small", "price": "0.125", "tokens": 18620}], "tax": "0.92", "total": "6.03"}
```

Each hour of input costs 92.8125 paise. The program rounds three hours to 93 each and gets 279; the exact sum is 278.4375, so 278.

## Understand The Problem

- Tokens are whole numbers, so adding them first loses nothing.
- The vendor rounds once a line and once for the tax; our sheet must round at the same places.
- A price arrives as text, and `Decimal` reads that text exactly.

> **Note:** Agree on these three things in writing with a customer's accounts team: what makes a line, where it is rounded, and which way a half goes.

## Coming Up With The Solution

### Example 1: two hours of half a paisa

Two rows of 100 tokens at 0.05 cost 0.5 paise each. Rounded one by one they give 1 + 1 = 2 paise. Added first, they are 200 tokens and exactly 1 paisa.

**Why this example?** The tokens are the same, and the only difference is when we round.

### Brute force

Move the point of each price, so that it is a whole number of millionths, and divide with a remainder. It uses no `Decimal`, but it searches all rows for every line.

### Optimal

One dict from model, kind and price to tokens. Then for each line multiply exactly, round half up once, and add the rounded amounts. Take the tax on that sum and round it once.

## Writing The Solution

Read the input, call `invoice`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r) per case and the extra space is O(l).

Common mistake: Repairing only the order of the steps and staying with floats. 1.005 is stored as slightly less than 1.005, so it rounds down, and one invoice in a hundred is still a paisa apart.

**Add exactly, round once, and round where the other side rounds.**

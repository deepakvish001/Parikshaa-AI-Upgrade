## Problem

**Repair a program that names the writer of a bill from the way its letters follow each other.**

```text
Input    Output
1        0 -7.917172
2 1      1 -5.278115
dal
gud
dal gu
```

Shop 1 knows none of the three steps of `dal`, so it gets 1/27 at best for each, and shop 0 gets 1/14.

## Understand The Problem

- A step is a symbol and the one before it; the first symbol follows the start mark.
- A new step is unlikely, never impossible.
- Only the comparison picks the shop, but the returned number must be right too.

> **Note:** Both faults end the same way: every shop has the chance 0.0, and the first of equal values is taken. One symptom, two causes.

## Coming Up With The Solution

### Example 1: two shops and a bill of one letter

Shop 0 wrote `ab`, shop 1 wrote `b` and `b`, alpha is 1. The torn bill is `b`. After the start mark shop 0 has seen one `a`: (0 + 1) / (1 + 27) = 0.036. Shop 1 has seen two `b`: (2 + 1) / (2 + 27) = 0.103. Shop 1 it is, with ln 0.103 = -2.269.

**Why this example?** The old program gives shop 0 a flat zero here, and one more unknown letter would do the same to shop 1.

### Brute force

Walking symbol by symbol with a dictionary is right, only slow in Python for long bills and many shops.

### Optimal

Add `alpha` to every count and `alpha * V` to every row total, then take logarithms of the whole table once. A bill picks its entries and adds them. The sum for 100,000 symbols is a number near -300,000, which is no problem at all.

## Writing The Solution

Read the input, call `whose_bills`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s * symbols) and the extra space is O(s * V^2).

Common mistake: Adding `alpha` on top only. A shop with few old bills then gets chances that add up to more than 1.

**Never let one unseen thing say never, and never multiply a thousand small numbers.**

## Problem

**Find the smallest cost of at least n pens when packs are limited.**

```text
Input          Output
3              90
11 10 4 30 5   100
11 10 4 30 1   41
9 5 4 18 3
```

With 11 pens, singles at 10 and packs of 4 at 30, three packs cost 90. With only one pack in stock, it is 30 + 70 = 100.

## Understand The Problem

- Extra pens are fine, so a pack can be bought even if it is not fully needed.
- The stock limits packs, not single pens.
- Money can be near 10^18.

> **Note:** Each extra full pack changes the cost by the same amount, `b - m * a`.

## Coming Up With The Solution

### Example 1: a pack that is cheaper than its pens

Take 14 pens, singles at 6, packs of 5 at 25 and 9 packs. Zero packs cost 84. Two packs and 4 singles cost 74. Three packs cost 75. The answer is 74.

**Why this example?** The extra pack is only just worse, so you must really compare.

### Brute force

Try every number of packs. With packs of 1 pen and n = 10^9 this is a billion steps for one case.

### Optimal

While all packs are fully used, each one changes the cost by the same amount, so the best is at an end: 0 or `min(s, n // m)`. Beyond that, only one more pack can matter: `min(s, ceil(n / m))`. Take the cheapest of the three.

## Writing The Solution

Read the input, call `cheapestPens`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pens-with-few-packs-left-run]]

The time complexity is O(1) per case and the extra space is O(1).

Common mistake: forgetting the stock limit, or forgetting the choice with spare pens.

**If the cost moves at a steady rate, check only the ends.**

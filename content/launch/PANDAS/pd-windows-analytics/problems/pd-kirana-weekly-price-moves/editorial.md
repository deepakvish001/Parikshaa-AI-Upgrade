## Problem

**For every report, compare it with the same shop's previous report and keep that shop's running total.**

```text
Input      Output
1          NaN NaN 100
4          NaN NaN 50
chai 100   50 50.0000 250
atta 50    -30 -60.0000 70
chai 150
atta 20
```

The fourth row is `atta` 20, and the previous `atta` was 50, so the change is -30 and the total is 70.

## Understand The Problem

- Rows of shops are mixed, so "previous" means previous inside the shop.
- The output keeps the input order.

> **Note:** the first report of a shop has nothing to compare with.

## Coming Up With The Solution

### Example 1: two shops taking turns

Take tea 10, rice 4, tea 15. The first two rows are first reports, so their change is missing and totals are 10 and 4. The third row is tea again: it looks back to 10, giving change 5, percent 50 and total 25.

**Why this example?** the row just above is rice, which shows why grouping matters.

### Brute force

A plain loop with two dictionaries, one for the last amount and one for the total of every shop, also works in one pass. In pandas the trap is to filter the frame again for each shop, which costs rows times shops.

### Optimal

`groupby("shop")["amount"]` gives `shift`, `diff` and `cumsum` that run inside each group and return a column lined up with the original rows. The percent is the amount divided by the shifted amount, minus one. A missing previous value makes the result NaN by itself.

## Writing The Solution

Read the input, call `shop_moves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: calling `diff` on the whole column, so a shop is compared with its neighbour.

**Group before you look back.**

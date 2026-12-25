## Problem

**How do you turn a bill table into lines of an exact form?**

```text
Input          Output
1              item,qty,price,amount
2              atta,2,45.50,91.00
atta 2 45.50   soap,3,20.00,60.00
soap 3 20.00   TOTAL,5,,151.00
```

2 times 45.50 is 91.00 and 3 times 20.00 is 60.00, so the total line shows 5 pieces and 151.00.

## Understand The Problem

- Quantities are whole numbers, money always has two decimals.
- The total line has an empty field where the price would be.

> **Note:** a row with quantity 0 is still printed.

## Coming Up With The Solution

### Example 1: a short bill

Take `pen 3 7.50` and `gum 1 1.00`. The amounts are 22.50 and 1.00. The lines are `pen,3,7.50,22.50` and `gum,1,1.00,1.00`, and the last is `TOTAL,4,,23.50`.

**Why this example?** both prices end in a zero that a plain print would drop.

### Brute force

Turn each price into whole paise, multiply with integers, and write rupees and paise with your own padding. It is exact, but you write all the formatting yourself.

### Optimal

Multiplying the columns `qty` and `price` gives the amount column at once, and `sum` gives the totals. Walking the columns together with `zip` keeps each column's own type, so the quantity prints as `3` and not `3.0`. The f-string format `.2f` writes two decimals every time.

## Writing The Solution

Read the input, call `bill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: using `round(x, 2)`, which prints `7.5` for 7.50.

**Compute with columns, then format each value on purpose.**

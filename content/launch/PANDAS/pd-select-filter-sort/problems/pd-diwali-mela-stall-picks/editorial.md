## Problem

**Which rows of the stall table are cheap and quick enough, or have a coupon?**

```text
Input         Output
1             s1 s3
3 100 15
s1 80 10 0
s2 150 5 0
s3 300 40 1
```

In sample 1 the stall `s1` passes both limits. `s2` fails the price limit and has no coupon. `s3` fails both limits, but its coupon is enough.

## Understand The Problem

- Price and wait must both be within the limits; "at most" includes the limit itself.
- A coupon alone is enough, whatever the other two values are.
- The rows stay in their old order.

> **Note:** the rule has an "and" inside an "or", so the brackets matter.

## Coming Up With The Solution

### Example 1: three snack stalls

Take budget 60 and wait limit 20. Stall one costs 40 with wait 25, stall two costs 60 with wait 20, stall three costs 200 with a coupon. The price mask is true, true, false. The wait mask is false, true, false. With `&` only stall two remains. With `|` and the coupon mask, stall three joins it. So the answer is stalls two and three.

**Why this example?** it shows each condition failing once and the coupon overriding both.

### Brute force

Loop over the rows, test the rule with `if`, and collect the good ones. It is correct and takes one step a row, but a Python loop over a table is slow and long to write.

### Optimal

A comparison such as `stalls["price"] <= budget` gives a whole column of `True` and `False`. Combine the columns with `&` and `|`, which work row by row, and pass the result to `stalls[...]`. Brackets are needed because `&` binds more tightly than `<=`.

## Writing The Solution

Read the input, call `pick_stalls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: writing `and` instead of `&`, which raises an error, or putting the coupon inside the bracket with the wait.

**Name your masks, then join them with brackets.**

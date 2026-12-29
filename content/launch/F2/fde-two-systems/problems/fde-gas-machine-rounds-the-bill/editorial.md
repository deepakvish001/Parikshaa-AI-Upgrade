## Problem

**Split the differences between bills and card slips into 2 groups: harmless rounding, and real mistakes.**

## Understand The Problem

A list where almost every row is "different" is worth nothing. The accountant needs the short list. A whole-rupee machine can move a bill by 50 paise at most, up or down, so that is our limit.

> **Note:** A tolerance is a business rule, not a coding trick. Get the number from the customer and write it in the report.

## Coming Up With The Solution

First the units: the bills are whole paise, the slips are rupees with a decimal point. Take a slip of `1024.6` for a bill of 102460. **Why this example?** `1024.6 * 100` gives a number a hair below 102460. `CAST` cuts it down to 102459, and an exact payment becomes a "rounding" row of 1 paisa.

**Round first, then cast: `CAST(ROUND(paid_rs * 100) AS INTEGER)`.** After that everything is whole numbers, and no comparison can surprise us.

## Writing The Solution

Work out `card_paise` once in a CTE, then use it in the difference and in the `CASE`. The second tab prints the amount with 2 decimals and removes the point.

[[code-tabs]]

## Testing / Reflection

In the sample the differences are 0, -2, -45 and 2700. Only the last one needs a phone call.

**Time complexity:** `O(M log M)` for `M` bills: one join on a key, and the sort.

**Common mistakes:** a bare `CAST`, `< 50` for a bill that ends in exactly 50 paise, and no `ABS`, which hides every card that was charged too little. That last one costs the agency money, so test it first.

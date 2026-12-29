## Problem

**Count the orders of each dairy when the app stored only the presses of a button.**

## Understand The Problem

Nothing in the table says order. An order is a story told by neighbouring rows: it failed, it hung, it was pressed again. So first a rule is agreed with Nandini in plain words, and only then a query is written.

> **Note:** For the next version ask the app team to send one order key with every press. Then no rule about 15 minutes is needed.

## Coming Up With The Solution

Look at V14: FAIL 10:00, TOUT 10:15, PAID 10:29, PAID 10:31, FAIL 18:00, FAIL 18:15:01. **Why this example?** It has a step of exactly 15 minutes, a purchase just after a paid one, and a step that is 1 second too long.

Ask each try one question: are you a retry of the one before you? Try 1 has nobody before it: new. Try 2 comes 900 seconds after a FAIL: retry. Try 3 comes 840 seconds after a TOUT: retry. Try 4 follows PAID: new. Try 5 follows PAID: new. Try 6 comes 901 seconds later: new. New tries are 1, 4, 5 and 6, so 4 orders.

## Writing The Solution

`LAG` runs inside each van. For the first try `prev_st` is NULL, the condition is not true, and `ELSE 1` counts it. A chain ends at `PAID`, so each paid order has exactly 1 `PAID` row and `paid_orders` is simply their count. Whole seconds from `strftime('%s', …)` avoid the rounding of `julianday`.

[[code-tabs]]

## Testing / Reflection

Check a step of 900 and of 901 seconds, 2 tries in the same second, and 2 vans of one dairy pressed at the same time. **Time complexity:** `O(n log n)` for the sort inside the window. Show Nandini `tries` beside `orders`: the distance between them is how bad the payment page is.

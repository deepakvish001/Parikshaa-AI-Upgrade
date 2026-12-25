## Problem

**Work out the bill of a nested slip where a combo of 3 or more parts gets its cheapest part free.**

```text
Input           Output
10+(30+20+50)   90
```

The combo `(30+20+50)` has three parts, so 20 is free and it costs 80. The outer level has no offer, so the bill is 10 + 80 = 90.

## Understand The Problem

- A part is one price or one combo, with its copies `k`.
- The free part is chosen by its price after `k` and after inner offers.
- The slip itself never gets an offer.

> **Note:** A combo must be finished before its price is known, and it may hold other combos. That is why the innermost one is always priced first.

## Coming Up With The Solution

### Example 1: copies that change which part is cheapest

Take `(3*5+12+20)`. The parts are 15, 12 and 20. The cheapest is 12, not the 5 written in the slip. So 12 is free and the combo costs 35.

**Why this example?** It shows that the free part is chosen after the copies are counted.

### Brute force

Find a combo with no combo inside, replace it by its price, and repeat. With about 25000 nested combos each search walks a long text again, which is too slow.

### Optimal

Read the slip once from left to right. For the current level keep the sum, the number of parts, the smallest part and the waiting `k`. On `(` push them and start fresh. On `)` work out the combo price, pop the level above and add the price to it as one part. No part is looked at twice.

## Writing The Solution

Read the input, call `billTotal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:combo-bill-one-part-free-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: applying `k` after choosing the cheapest part, or giving an offer to 2 parts or to the whole slip.

**With nesting, keep on a stack only the summary each level needs.**

## Problem

**How do you use the oldest feed first and throw away spoiled feed without searching every item?**

```text
Input        Output
6            3
in hay 5 4   3
in hay 3 2   3
use hay 3    0
stock hay
spoil 6
stock hay
```

`use hay 3` takes both sacks of day 3 and one of day 5. `spoil 6` removes the other three.

## Understand The Problem

- "Before `day`" means strictly smaller.
- One item can have many lots, and one day can hold many items.

> **Note:** A lot that has been used up must leave both indexes.

## Coming Up With The Solution

### Example 1: two feeds

Deliver `corn` for day 9, 2 sacks, and `bran` for day 4, 1 sack. The day index is 4: bran, 9: corn. `spoil 5` looks at the view of days below 5, which holds only day 4. It removes the one sack of bran and clears the view, so day 4 leaves the index too. Corn was never visited.

**Why this example?** only the old part was touched.

### Brute force

For every `spoil`, go through all items and remove their old lots. With 30000 items and 30000 spoils this is 900 million visits, almost all of them useless.

### Optimal

Keep for each item a `TreeMap` from day to sacks, so `firstKey()` is the lot to use. Keep also a `TreeMap` from day to the items with a lot that day. `headMap(day)` is a window on the earlier days: visit its entries, remove those lots, then `clear()` the window, which deletes them from the real map. A running total per item answers `stock`.

## Writing The Solution

Make one `Store`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: using `headMap(day, true)`, which also throws away feed that is still good today.

**A view of a map lets you work on one range of keys.**

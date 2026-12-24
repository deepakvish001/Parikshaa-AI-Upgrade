## Problem

**Keep item details within a total size, removing the longest unused ones when needed.**

```text
Input      Output
10 6       0
S 1 50 4   0
S 2 60 5   50
L 1        1
S 3 70 6   -1
L 2        50
L 1
```

Items 1 and 2 use 9 units. Item 1 is looked up. Item 3 needs 6, the total is 15, and item 2 is the oldest, so it goes. The total is 10, which fits.

## Understand The Problem

- `S item price size` stores or replaces and may remove several items.
- `L item` returns the price and counts as a use.
- The limit is on the total size, not on the number of items.

> **Note:** A total equal to `space` is fine.

## Coming Up With The Solution

### Example 1: a save that replaces an item

With space 6, save item 1 with size 4 and then item 1 again with size 2. The total is 2, not 6. Item 2 with size 4 then fits without removing anything.

**Why this example?** It shows that the old size must be taken away first.

### Brute force

Keep a list, search it and add all sizes again after each change. With 20000 items this is hundreds of millions of steps.

### Optimal

Keep a map and a chain ordered by last use, plus the total size. On a save, remove the old entry of this item from the total and the chain, add the new one at the newest end, then drop from the old end while the total is larger than `space`.

## Writing The Solution

Make one `PriceMemory`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:billing-machine-price-memory-run]]

The time complexity is O(q) and the extra space is O(q).

Common mistake: using `if` where `while` is needed, or keeping the old size in the total.

**An item can leave only once, so the loop is cheap overall.**

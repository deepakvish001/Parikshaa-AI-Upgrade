## Problem

**Keep counts of many shops on a small shared board by a given rule, then read it, give the promised limit and find how wrong it really is.**

```text
Input       Output
1           3 1 1
4 3 2 3 7   6.342658 0
1 4 1 5
2 1 1 3
1 4 2
1 2
0 1
```

Shop 4 shares a cell with shop 1 in row 0 but is alone in row 1, so it reads 1, its true total. Shop 2 never came, yet both its cells are used by others and it reads 1.

## Understand The Problem

- A reading can be too high, never too low.
- The worst excess looks at every shop that came, asked or not.
- The limit uses the sum of all amounts, not the number of scans.

> **Note:** The limit is a promise about most shops for random `a` and `b`. The worst excess can still pass it.

## Coming Up With The Solution

### Example 1: one cell already high

A shop's cells hold 7 and 2 and it gives 3 parcels. The reading is 2, so the new value is 5. The cell with 2 becomes 5; the cell with 7 stays.

**Why this example?** Adding 3 to both would make the 7 a 10, though the shop can explain only 5 of it.

### Brute force

Compute each column inside the walk and add up every shop's true total by going over all scans again: 40,000 scans and thousands of shops make hundreds of millions of steps.

### Optimal

The columns depend only on the id, so hash all ids in one array step; the product stays under 2.2 · 10^18 and fits 64 bits. The walk is a true loop, since every scan reads what earlier ones wrote; plain lists are faster than single array cells here. Then `np.unique` gives the shops, their totals are added up once, and all readings come from one indexing step.

## Writing The Solution

Read the input, call `board_counts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + q) r + n log n) and the extra space is O(r (w + n)).

Common mistake: Working out the smallest cell again while writing. After the first write it may have grown, and the next cells rise twice.

**Hash in bulk, walk in order, read the smallest, and measure the error where you can.**

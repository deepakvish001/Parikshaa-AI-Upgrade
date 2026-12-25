## Problem

**What part of its block's money did each student pay?**

```text
Input           Output
1               north asha 87.50
4               north binu 12.50
north asha 30   south asha 100.00
south asha 50
north binu 10
north asha 40
```

The rows of north add up to 80. asha appears twice with 30 and 40, so her 70 is 87.50 percent, and binu has 12.50. The row of south belongs to another student with the same name, who paid all 50 rupees of that block.

## Understand The Problem

- Purchases must first be added up per student of a block.
- The key is the pair block and student, never the name alone.

> **Note:** a block can have a total of 0.

## Coming Up With The Solution

### Example 1: repeated purchases

Block red has rows `x 2`, `y 5`, `x 3`. Summing by the pair gives x 5 and y 5. The block total is 10 and it is written next to both students. Each share is `100 * 5 / 10`, so 50.00 each.

**Why this example?** without the first sum, x would be listed twice with 20 and 30 percent.

### Brute force

Keep a dictionary of sums per pair. For every pair, add all the pairs of the same block and divide. That is fine for small bills but walks over every pair again and again.

### Optimal

There are two groupings. First `groupby(["block", "student"], as_index=False)["rupees"].sum()` gives one row per student of a block, already sorted by both keys. Then the block total is needed on each of these rows, which is what `paid.groupby("block")["rupees"].transform("sum")` gives. Dividing column by column finishes the job. A block with total 0 gives `0 / 0`, which pandas stores as a missing value, so `fillna(0.0)` turns it into 0.

## Writing The Solution

Read the input, call `block_share`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: dividing by `paid["rupees"].sum()`, which gives the share of the whole hostel, not of the block.

**Share means a sum first, then divide by the total of the group it belongs to.**

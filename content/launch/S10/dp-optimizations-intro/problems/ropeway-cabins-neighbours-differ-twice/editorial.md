## Problem

**Pick one offer per station so that neighbours differ in colour and maker, with the smallest total cost.**

```text
Input   Output
3       9
2
1 1 2
2 2 5
3
1 3 1
3 2 4
3 3 6
3
1 2 1
2 3 7
1 1 3
```

The second station can cost 6, 6 or 8 in total. The offer of cost 3 at the last station joins the total of 6 and ends at 9.

## Understand The Problem

- A station gets exactly one of its offers.
- Both features must differ between neighbours, not just one.
- When a station has no offer that can follow, the answer is `-1`.

> **Note:** The row of the DP can have thousands of entries, but almost all of them can never be the best choice.

## Coming Up With The Solution

### Example 1: why one backup is not enough

The row has totals 1 for colour 1 maker 2, 2 for colour 2 maker 3, and 3 for colour 2 maker 4. The best is (1, 2). A new offer with colour 1 and maker 3 cannot use it. Among other colours, (2, 3) clashes on the maker, so (2, 4) with total 3 is the answer.

**Why this example?** The second backup must have a different maker from the first, or both clash together.

### Brute force

For each offer, scan all offers of the station before. With two stations of 20000 offers this is 400 million pairs.

### Optimal

Let (x, y) be the colour and maker of the cheapest entry of the row. An offer (c, m) with c ≠ x and m ≠ y uses it. If c = x, it needs colour ≠ x: keep the two cheapest such entries with different makers, and one of them has maker ≠ m. If m = y and c ≠ x, the same holds with colour and maker swapped. So five entries serve every offer, and each row is handled in linear time.

## Writing The Solution

Read the input, call `cheapestLine`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ropeway-cabins-neighbours-diff-run]]

The time complexity is O(total offers) and the extra space is O(total offers).

Common mistake: keeping only the two or three cheapest entries of the row. They may all share one colour.

**In a DP with a "must differ" rule, keep the best entries with different keys.**

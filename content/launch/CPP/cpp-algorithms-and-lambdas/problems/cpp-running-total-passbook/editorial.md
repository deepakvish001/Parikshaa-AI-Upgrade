## Problem

**How do you turn entries into balances, and balances back into entries?**

```text
Input        Output
100          150 120 320
3            -20 0 420
50 -30 200
3
80 80 500
```

The first account starts at 100: adding 50 gives 150, taking 30 gives 120, adding 200 gives 320. For the second account, 80 minus 100 is -20, then 80 minus 80 is 0, then 500 minus 80 is 420.

## Understand The Problem

- Both accounts start at the same opening amount.
- Balances need `long long`, even though one entry fits in an `int`.
- Either list may be empty.

> **Note:** the first item is special in both directions.

## Coming Up With The Solution

### Example 1: three days at the counter

Open with 40 and write entries 5, -15, 8. Put the opening into the first entry: 45, -15, 8. Running sums are 45, 30, 38. Now go back: the differences of neighbours are 45, -15, 8, and taking 40 from the first gives 5, -15, 8 again.

**Why this example?** one step undoes the other, and only the first item needs the opening.

### Brute force

For every day add all entries from the first one again. With 20000 entries that is about two hundred million additions, for work that needs one pass.

### Optimal

`partial_sum` writes the running total of a range. It keeps that total in the value type of the input, so summing a `vector<int>` overflows even when the output holds `long long`. Copy the entries into a `long long` vector first and add the opening to its first item. `adjacent_difference` writes the first item unchanged and then each item minus the one before it, so subtract the opening from the first result. Check for an empty vector before touching item 0.

## Writing The Solution

Read the input, call `balancesAfter`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: calling `partial_sum` directly on the `int` entries and expecting a wide result.

**The type that is added in matters as much as the type that stores the answer.**

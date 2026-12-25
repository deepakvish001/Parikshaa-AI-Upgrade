## Problem

**How do you list a total for every stall on every day, with 0 where nothing came?**

```text
Input        Output
1            4
3            chaat 1 30
toys 2 50    chaat 2 0
chaat 1 30   toys 1 0
toys 2 20    toys 2 70
```

Two stalls and two days make four lines. Two of them have no receipt and show 0.

## Understand The Problem

- The days of a fair are the days seen in any receipt of that fair.
- Several receipts of one stall on one day make one line.

> **Note:** a day that no receipt mentions is not part of the register.

## Coming Up With The Solution

### Example 1: a gap in the grid

Stall `a` has receipts of 4 and 6 on day 3, and stall `b` has one of 5 on day 7. Grouping gives two totals: (a, 3) is 10 and (b, 7) is 5. Unstacking the days gives a grid with columns 3 and 7 and rows a and b, with two empty places that become 0. Stacking reads the grid row by row: a 3, a 7, b 3, b 7.

**Why this example?** each stall borrows a day from the other, which plain grouping never does.

### Brute force

Keep totals in a dictionary and loop over every stall with every seen day, taking 0 when the pair is missing. It is simple and correct.

### Optimal

`groupby(["stall", "day"]).sum()` gives a Series with a two-level index that holds only real pairs. `unstack("day", fill_value=0)` moves the days into columns, so every stall gets every day. `stack()` moves them back into the index, keeping the stall outside and the day inside, both sorted.

## Writing The Solution

Read the input, call `full_register`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n + s d) and the extra space is O(n + s d).

Common mistake: unstacking the stall level instead, which lists the register day by day.

**Unstack to see the whole grid, stack to make it long again.**

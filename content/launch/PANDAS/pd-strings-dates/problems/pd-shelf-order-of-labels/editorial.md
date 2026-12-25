## Problem

**How do you order labels made of a word and two numbers?**

```text
Input                               Output
1                                   ART-4-1 ART-4-3 SCI-1-7 SCI-2-5
4 SCI-2-5 ART-4-1 SCI-1-7 ART-4-3
```

`ART` comes before `SCI`. Inside `ART` rack 4 is shared, so slot 1 goes before slot 3. Inside `SCI` rack 1 goes before rack 2.

## Understand The Problem

- One label holds three facts, and each needs its own column.
- Rack and slot are numbers, although they arrive inside text.

> **Note:** after the split the new columns are still text.

## Coming Up With The Solution

### Example 1: two racks of one section

Take `GEO-12-1` and `GEO-3-8`. As text, `1` is smaller than `3`, so `GEO-12-1` would come first. Split them: the rows are (`GEO`, `12`, `1`) and (`GEO`, `3`, `8`). Turn the last two columns into integers. Now 3 is smaller than 12, so `GEO-3-8` comes first.

**Why this example?** the order changes only because the racks became numbers.

### Brute force

Search for the smallest remaining label again and again, splitting labels while comparing. It is right, but with `20000` labels it makes about two hundred million comparisons.

### Optimal

Call `s.str.split("-", expand=True)`: it returns a frame with one column for each piece. Name the columns, change `rack` and `slot` with `astype(int)`, and `sort_values` on section, rack and slot. The frame keeps the original row numbers, so its sorted index picks the labels from the first series in shelf order. An empty list is returned at once, because splitting nothing makes no columns to name.

## Writing The Solution

Read the input, call `shelf_order`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: sorting the labels or the split pieces as text, where `10` comes before `2`.

**Split first, convert the numbers, then sort.**

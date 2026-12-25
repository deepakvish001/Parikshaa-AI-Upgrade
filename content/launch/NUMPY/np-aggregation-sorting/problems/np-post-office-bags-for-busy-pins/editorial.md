## Problem

**Which pin codes are busy, and which bag does every parcel go to?**

```text
Input                                Output
1                                    110001 400001
5 2                                  1 2 1 2 0
110001 400001 110001 400001 700001
```

Pins `110001` and `400001` have two parcels each, which reaches `k = 2`. They are numbered in increasing order, `1` and `2`. Pin `700001` has one parcel, so its bag number is `0`.

## Understand The Problem

- Bag numbers have no gaps: quiet pins are not counted.
- The order of bags follows the pin value, not the arrival time.

> **Note:** `np.unique` already returns the values sorted, which is exactly the bag order.

## Coming Up With The Solution

### Example 1: a quiet pin in the middle

Take pins `30 10 20 30 10` (shortened) and `k = 2`. The different pins are `10 20 30` with counts `2 1 2`. The mask of busy pins is `True False True`. Its running sum is `1 1 2`, and keeping it only where the mask is true gives `1 0 2`. The inverse is `2 0 1 2 0`, so the parcels get `2 1 0 2 1`.

**Why this example?** the quiet pin sits between two busy ones, so numbering all pins would give `3` where `2` is right.

### Brute force

For every different pin, count it by reading the whole list, then look each parcel up. With 2000 different pins that is four million steps.

### Optimal

Ask `np.unique` for `return_inverse` and `return_counts`. `counts >= k` marks the busy pins. `np.cumsum` of that mask counts busy pins from the left, so at each busy pin it is its bag number; `np.where` writes `0` elsewhere. Indexing this table with `inverse` gives every parcel its number at once, and `values[busy]` is the first line.

## Writing The Solution

Read the input, call `pack_bags`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using `inverse + 1` or the position among all pins as the bag number.

**Work once per different value, then spread the result back with the inverse.**

## Problem

**How do you turn many rows per worker into one card per worker, listed by name?**

```text
Input        Output
4            arun 3 3 1 400
sita 9 500   sita 9 5 3 800
arun 3 400
sita 2 300
sita 5 0
```

arun has one row. sita has three: they start at scene 9, end at scene 5, and pay 500 + 300 + 0.

## Understand The Problem

- `first` and `last` follow the order of the list, so they are not the minimum and maximum.
- The total can reach 3 * 10^13 and needs `long`.

> **Note:** the map must be a `TreeMap`.

## Coming Up With The Solution

### Example 1: merging three rows

Take rows of `dev`: scene 7 pay 2, scene 4 pay 3, scene 8 pay 1. Each becomes a card of one day. Merging the first two gives `(7, 4, 2, 5)`. Merging that with the third gives `(7, 8, 3, 6)`. In the merge, the left card is the earlier one, so `first` comes from the left and `last` from the right.

**Why this example?** the smallest scene, 4, is neither the first nor the last.

### Brute force

For every distinct name, filter all rows again. With 30000 different names that is 900 million checks.

### Optimal

`Collectors.toMap` takes a key, a value, a merge and a map maker. The value turns one row into a card of one day. The merge is called only when the key is already there; it receives the old card first and the new one second. Days and totals are added. `TreeMap::new` keeps the names sorted. The work is one pass with a map lookup for each row.

## Writing The Solution

Read the input, call `paySheet`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: leaving out the merge function; the first repeated name then throws `IllegalStateException`.

**Every `toMap` needs an answer to the question "what if the key repeats?".**

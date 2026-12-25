## Problem

**Split the items by whether the price is at most `cap`, and print both shelves.**

```text
Input      Output
4 50       budget 2: soap, chai
soap 40    premium 2: ghee, oil
ghee 500
chai 20
oil 120
```

With `cap` `50`, the prices `40` and `20` pass the test while `500` and `120` fail. Each shelf keeps the input order.

## Understand The Problem

- The test has only two answers, so there are exactly two shelves.
- A price equal to `cap` belongs to `budget`.
- A shelf may get nothing, and its line must still appear.

> **Note:** joining an empty stream gives an empty string, so the `-` needs its own check.

## Coming Up With The Solution

### Example 1: one empty side

Take `cap` = `8` with `nib 8` and `ink 3`. Both pass `price <= 8`. The `true` list is `nib, ink`; the `false` list exists and is empty, so its line is `premium 0: -`.

**Why this example?** it has both traps, the equal price and the empty shelf.

### Brute force

Loop once for each shelf and add names with `+=`. Every `+=` copies the string built so far, so long shelves become slow.

### Optimal

`Collectors.partitioningBy(test)` returns a map with two entries, `true` and `false`, whatever the data is. So `get(false)` is an empty list and never `null`. For each list, take the size as the count, and join the names with `Collectors.joining(", ")`, or write `-` when the list is empty. The whole work is one pass over the items.

## Writing The Solution

Read the input, call `shelves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: using `groupingBy` with a boolean key; it creates no key for a group that never occurred, and `get` then returns `null`.

**For a yes or no split, `partitioningBy` always gives you both sides.**

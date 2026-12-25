## Problem

**What is each asked player's total over two score sheets that list different people?**

```text
Input       Output
1           52 35
2 2 2
asha 30
ravi 12
asha 5
ravi 40
ravi asha
```

The sheets hold Asha and Ravi in both matches. Ravi has 12 and 40, Asha has 30 and 5, and Ravi is asked first.

## Understand The Problem

- The position of a name on a sheet means nothing; only the name does.
- A player with total 0 is different from a name on no sheet, which gets `-1`.

> **Note:** the totals must be integers, although filling gaps can turn a column into floats.

## Coming Up With The Solution

### Example 1: one player missing from a match

Let match 1 be `dev 4, sara 9` and match 2 be `sara 1, neel 6`. Adding with a fill value of 0 gives dev 4, sara 10, neel 6. Asked `neel, sara, om`, reindex gives 6, 10 and -1.

**Why this example?** it has a player on one sheet only, on both, and on none.

### Brute force

For each asked name, walk through both sheets and add the matching runs, keeping note of whether anything matched. It is fine for small sheets but walks all rows again for every name.

### Optimal

A `Series` with names as its index lines values up by label. `first.add(second, fill_value=0)` adds them and treats a missing side as 0. Then `reindex(asked, fill_value=-1)` picks the asked names in their order and marks the unknown ones. Finally `astype("int64")` removes the `.0` that the gaps brought in.

## Writing The Solution

Read the input, call `totals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(a + b + k) and the extra space is O(a + b).

Common mistake: writing `first + second`, which turns every one-match player into `NaN`.

**Series are matched by label, so decide what a missing label should mean.**

## Problem

**Walk through a model made of parts, count every weight sheet once, count the values that learn and list every name for the saved file.**

```text
Input              Output
1                  3 9 7
4 3 6              scale 1
2 3 2              first.w 6
1 2                second.b 2
1 2                4
0                  scale
0 0 1              first.w
weight 0 scale 3   first.mean
inner 0 first 1    second.b
inner 0 second 2
weight 1 w 0
note 1 mean 1
weight 2 b 2
```

`scale` has the shape `()` and so 1 value, `first.w` has 6 and `second.b` has 2. The part `second` is frozen, so 7 of the 9 values learn. The note is in the file but not among the weights.

## Understand The Problem

- Same shape does not mean same sheet. Only the same object does.
- The first name belongs to the order of the walk, not to the order of the input lines.
- A single number has the shape `()`, and the product of no dimensions is 1.

> **Note:** Tied sheets are common: a language model often reads and writes words with one table. Counting it twice gives a wrong size, and giving it to the update twice moves it twice.

## Coming Up With The Solution

### Example 1: a tied table of 12 values

`read.table` and `say.table` are one sheet of 12 values, and `say.b` has 3. `say` is frozen. The walk writes three names. The sheet is counted at `read.table`; at `say.table` it is only marked frozen. Total 15, learning 0.

**Why this example?** The first place looks free, and only the later place freezes the sheet.

### Brute force

Write all places in a list and search the whole list for every weight. For 5000 names that is up to 25 million looks.

### Optimal

One walk carries two things down: the name so far and whether something above is frozen. Each weight adds its name to the file. A dict with `id(sheet)` as key keeps the first name and the count, and a set keeps the frozen identities. After the walk, add the counts that are not in the set.

## Writing The Solution

Read the input, call `take_stock`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N) for N names and the extra space is O(N).

Common mistake: Skipping a part that was seen before. The count stays right, but its other names are missing from the file, and a later frozen place is never noticed.

**Count by identity, save by name.**

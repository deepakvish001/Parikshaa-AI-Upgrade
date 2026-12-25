## Problem

**Count the rows of `n` letters that split into list words in at least two ways.**

```text
Input   Output
3 3     4
ab
a
b
```

A row has a second cut exactly when it contains `ab`. Four of the eight rows do.

## Understand The Problem

- The answer counts rows, not cuts.
- A letter that is in no bundle never helps.

> **Note:** Every unfinished bundle is the end of the row read so far, so a longest one decides all others that are possible.

## Coming Up With The Solution

### Example 1: bundles `a`, `aa` and the row `aaa`

After one sack: 1 way, and `aa` is open. After two sacks: `a` + `a` or `aa`, so 2 ways, and `aa` is open with 1 way. After three sacks there are 1 + 2 = 3 ways, kept as 2.

**Why this example?** It shows why the ways inside an open bundle matter.

### Brute force

There are up to 3^500 rows, so listing them is hopeless.

### Optimal

Read a row from left to right. All that matters is a table: for each trie node of an open bundle the number of ways, and at the root the ways with nothing open. Cap everything at 2. A letter moves every entry to its child, and a finished word also adds its ways to the root. Search from the start table, number every new table, and then push the counts of rows along these moves `n` times.

## Writing The Solution

Read the input, call `twoWayRows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:spice-wagon-bundles-cut-two-wa-run]]

The time complexity is O(S · T + S · n), S is the number of reachable states and T the number of trie nodes and the extra space is O(S · T).

Common mistake: forgetting the cap, so the tables never end.

**When the inner DP is small, make its whole table the outer state.**

## Problem

**Find the shortest length of a garland that holds both orders, and count the different such garlands.**

```text
Input   Output
abcd    5 4
ae
```

The orders are abcd and ae. The first flower a serves both. Then e must be woven among bcd, in 4 places. Each gives a different garland of 5 flowers.

## Understand The Problem

- A garland is a string, so two ways of building the same string count once.
- Only shortest garlands count.
- The count is taken modulo 1000000007, the length is not.

> **Note:** Counting the routes through the table overcounts. We must count strings.

## Coming Up With The Solution

### Example 1: one string, two routes

Take orders `gm` and `mg`. The shortest garland has 3 flowers. `gmg` uses the m of both orders once. `mgm` uses the g once. So the count is 2. Note that when the two orders end with different letters, a garland ending in one letter can never equal a garland ending in the other.

**Why this example?** It shows where two counts may be added safely.

### Brute force

Build every shortest garland as a string and put them in a set. The set grows exponentially.

### Optimal

Let `size[i][j]` be the shortest length for the first `i` and `j` letters. If the last letters are equal, every shortest garland ends in it, so copy the count of the diagonal. If they differ, the garland ends in one of the two letters. Take the smaller length. On a tie add both counts, since strings with different last letters are different. With an empty order there is exactly 1 garland.

## Writing The Solution

Read the input, call `countGarlands`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:festival-garland-count-shortes-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: adding the counts of all equal-length routes even when the letters match.

**Add counts only when the branches give surely different strings.**

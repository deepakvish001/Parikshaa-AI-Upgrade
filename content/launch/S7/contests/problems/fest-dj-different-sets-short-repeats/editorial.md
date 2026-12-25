## Problem

**Count the different strings you get by crossing out letters of `s`, where no letter comes more than `k` times in a row.**

```text
Input   Output
4 1     7
abab
```

With `k = 1` neighbours must differ. From `abab` the strings a, b, ab, ba, aba, bab and abab can be made, seven in all.

## Understand The Problem

- The order of the kept songs never changes.
- The same string from two choices counts once.
- The limit is about the new list, not about `s`.

> **Note:** The limit 1 means no two equal neighbours at all.

## Coming Up With The Solution

### Example 1: one letter repeated

Take `aaa` with `k = 2`. First a: one list, a. Second a: the run 1 group is still just a, and run 2 is aa. Third a: run 1 is a again, run 2 is aa again. The total stays 2.

**Why this example?** It shows why a group is replaced and not added to.

### Brute force

Keep all different lists in a set and extend them song by song. The set can double at every song, hopeless for 100000 songs.

### Optimal

Let `ends[c][r]` count different lists that end in exactly `r` copies of `c`. When `c` arrives, every list not ending in `c`, and the empty one, gives a list with run 1. A list with run `r-1` gives run `r`. These contain all the old lists of the row, so the row is replaced by the new values: shift it and put the new first number in front. Keep the sum of each row and of all rows.

## Writing The Solution

Read the input, call `countSets`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fest-dj-different-sets-short-r-run]]

The time complexity is O(n · k) and the extra space is O(26 · k).

Common mistake: adding the new lists to the old ones. The same string is then counted again for each way of making it.

**A new copy of a letter rebuilds its group; it never adds to it.**

## Problem

**For every atom, count the different substrings of the string from the seed to it.**

```text
Input         Output
7             1 2 2 5 8 8 11
1 1 2 4 4 5
bbbabba
```

The line of atom 7 is `bbaba`. It has the 8 patterns of `bbab` and the new ones `aba`, `baba` and `bbaba`, together 11.

## Understand The Problem

- Only atoms above `v` matter for `v`, never another branch.
- Equal lines get equal counts.
- A new pattern of `v` always ends at `v`.

> **Note:** All lines together can have more than a billion letters, so they cannot be written out.

## Coming Up With The Solution

### Example 1: the same letters in two branches

Let the seed be `a`, with a child `b`, which has two children `a` and `b`. The line `ab` has 3 patterns. For `aba` the ending `a` is old, so 3 - 1 = 2 are new: 5. For `abb` the ending `b` is old: also 5.

**Why this example?** Both children start again from the count of their parent.

### Brute force

Put all substrings of every line into a set. One line of 50000 letters alone has 1.25 billion of them.

### Optimal

The count of `v` is the count of its parent plus `depth - x`, where `x` is the longest common ending with the line of an atom above. Build one suffix automaton of all lines, from short lines to long ones. The preorder of its link tree sorts the lines by their reversed strings, and the common ending of two lines is the length of their lowest common ancestor, a range minimum. The best partner of `v` is one of its two neighbours in this order among the atoms above. So walk depth-first with a sorted set, insert on entering and delete on leaving.

## Writing The Solution

Read the input, call `lineVarieties`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crystal-that-branches-run]]

The time complexity is O(n log n) and the extra space is O(n log n).

Common mistake: undoing the steps of an automaton for one line. Its cost is only small on average, and undoing repeats the expensive steps.

**In a sorted order of strings, the best partner is always a neighbour.**

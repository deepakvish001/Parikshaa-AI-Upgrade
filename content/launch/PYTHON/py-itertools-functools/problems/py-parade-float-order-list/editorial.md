## Problem

**How do you list every different parade order that breaks no ban?**

```text
Input   Output
bab     1
1       bba
ab
```

With floats `bab` there are three different orders. `abb` and `bab` both put `a` right before `b`, so only `bba` remains.

## Understand The Problem

- Floats of one type are alike, so a line-up is just its string.
- A pair bans one direction only, between neighbours only.

> **Note:** `sorted` on tuples of letters gives the same order as sorting the strings of equal length.

## Coming Up With The Solution

### Example 1: two alike floats

Take `xxy` with the ban `yx`. `permutations` yields six tuples, but only three strings differ: `xxy`, `xyx`, `yxx`. The last two contain `yx`, so the answer is `xxy` alone.

**Why this example?** the repeated letter shows why a set is needed, and the ban shows that direction matters.

### Brute force

Build the string one letter at a time from the counts that remain, trying letters in order and stopping early at a banned pair. It makes no repeats, but it needs your own recursive function.

### Optimal

`permutations(floats)` gives every order of the positions, at most `8! = 40320`. A set keeps one copy of each, and `sorted` puts them in alphabetical order. For each one, `zip(line, line[1:])` walks the neighbouring pairs; keep the line when no pair is in the banned set.

## Writing The Solution

Read the input, call `parade_orders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n! * n) and the extra space is O(n!).

Common mistake: forgetting the set, so that `aab` type input prints every line-up twice or more.

**`permutations` counts positions, not values.**

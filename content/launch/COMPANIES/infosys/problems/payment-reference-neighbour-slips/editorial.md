## Problem

**Count the pairs of nearby entries that differ by one swap of neighbouring letters.**

```text
Input   Output
4 2     3
abc
bac
abc
acb
```

`abc` and `bac` differ by swapping the first two letters. `bac` and the next `abc` do too. The last pair `abc`, `acb` swaps the last two. The two equal codes are not counted.

## Understand The Problem

- The limit `k` is about places in the register, not about letters.
- A swap of two equal letters changes nothing, so it must be skipped.
- Every pair of positions counts, even when the codes repeat.

> **Note:** A code has at most 10 letters, so it has at most 9 possible partners. That is the whole trick: do not search the register, build the partners.

## Coming Up With The Solution

### Example 1: a small register

Take codes `xy`, `yx`, `yx` with `k = 2`. When the second code arrives, the map holds `xy` once, so the total becomes 1. The third code `yx` finds `xy` once again, so the total becomes 2. The pair of the two equal `yx` entries is not counted.

**Why this example?** It has a repeated code, so it shows that positions are counted and that equal codes are not partners.

### Brute force

Compare each entry with the k entries before it. With 50000 entries and k near 25000 this is more than a billion comparisons, too slow.

### Optimal

Keep a map from code to how many times it appears among the last k entries. For a new code, swap each pair of different neighbours, look the result up in the map and add the count. Different swap places give different strings, so nothing is counted twice. Then add the new code and remove the code that left the window.

## Writing The Solution

Read the input, call `countSlips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:payment-reference-neighbour-sl-run]]

The time complexity is O(n · L^2) and the extra space is O(n · L).

Common mistake: Forgetting to skip equal neighbours. Then a code counts all its own copies as slip pairs.

**When a string has few neighbours, generate them and look them up instead of comparing pairs.**

## Problem

**Count the windows of the text with at most k slips against the rule, and find the first.**

```text
Input    Output
3 1      2 1
ab
c
d
acdbce
```

`acd` fits all three positions. `bce` fits `b` and `c` but `e` is not `d`, so it has one slip. The other two windows miss all three.

## Understand The Problem

- A position accepts a set of letters, not one letter.
- At most `k` slips, and `k` is at most 3.
- A text shorter than the rule has no window.

> **Note:** Hashing and prefix functions do not help, because a position accepts many letters.

## Coming Up With The Solution

### Example 1: a rule of two positions

Rule `a`, `b` with `k = 0` on the text `aab`. After `a`, bit 0 is on. After the next `a`, the shift moves it to bit 1, but `b` is not `a`, and a new bit 0 is on. After `b`, bit 1 is on: a full match starting at 2.

**Why this example?** It shows that one shift advances every partial match together.

### Brute force

Compare each window letter by letter: `n·m = 10^9` in the worst case, since matching windows never stop early.

### Optimal

Let `B[c]` hold a bit for every rule position that accepts letter `c`. Let bit `i` of `D_j` say that the first `i + 1` positions match the text ending here with at most `j` slips. For a letter `c`: shift `D_j` left and set bit 0, then keep the bits in `B[c]`. For `j ≥ 1` also add the old `D_(j−1)` shifted the same way: that spends one slip on `c`. A window is suspicious when bit `m − 1` of `D_k` is on. With 64 bits in a word this is about 3·10^7 word steps.

## Writing The Solution

Read the input, call `findScams`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:scam-sms-window-few-slips-run]]

The time complexity is O(n · (k+1) · m / w), w bits per machine word and the extra space is O((26 + k) · m / w).

Common mistake: using the new `D_(j−1)` instead of the old one.

**When the pattern is short enough for a bitset, one shift can move all prefixes at once.**

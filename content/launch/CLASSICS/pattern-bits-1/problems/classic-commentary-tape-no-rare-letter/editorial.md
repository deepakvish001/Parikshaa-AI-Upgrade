## Problem

**Find the longest clip in which every letter present occurs at least `k` times, and where it starts.**

```text
Input       Output
9 2         5 5
aabxbbbbb
```

The letter `x` cuts the string into `aab` and `bbbbb`. `bbbbb` is fair with length 5. `aab` holds `aa`, which is shorter.

## Understand The Problem

- The rule is about counts inside the clip, not in the whole string.
- A fair clip of length below `k` cannot exist.
- The start is counted from 1, and `0 0` means none.

> **Note:** Making a clip longer can turn it fair or unfair, so a plain sliding window has no clear rule for moving its left end.

## Coming Up With The Solution

### Example 1: a string that needs two rounds of cutting

Take `ccdcxdd` with `k` 2. Counts are c 3, d 3, x 1, so cut at `x`: `ccdc` and `dd`. In `ccdc` the letter d is there once, so cut again: `cc` and `c`. Now `cc` and `dd` are both fair, and `cc` starts first.

**Why this example?** The letter d is common in the whole string but rare in one piece. It also ends in a tie.

### Brute force

Try every start and extend to every end, keeping the number of letters still below `k`. With 100000 balls that is about 5 billion steps.

### Optimal

If a letter occurs fewer than `k` times in a piece, no fair clip inside the piece can include it, since the clip has even fewer copies. So cut there and look at each part on its own. A part with no rare letter is itself fair and is the longest one inside it. Every level of cutting removes at least one of the 26 letters from the parts, so there are at most 26 levels and each costs O(n). Keep a new best only if strictly longer, as pieces are visited from left to right.

## Writing The Solution

Read the input, call `longestClip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-commentary-tape-no-rar-run]]

The time complexity is O(26 · n) and the extra space is O(26 · 26).

Common mistake: cutting once using the counts of the whole string and trusting the pieces.

**What can never be in the answer is a wall: cut there and solve the rooms.**

## Problem

**Count the lists of `n` wishes for which the habit makes exactly `d` more brews than the best plan.**

```text
Input     Output
3 2 3 1   6
```

Six of the 27 lists have one extra brew, for example 3 2 1: the habit brews three times, the best plan twice.

## Understand The Problem

- The habit is fixed. The best plan may empty any kettle and knows the future.
- Both start with the same kettles, kinds `1` to `c`.
- Only the difference counts, not the number of brews.

> **Note:** The difference never goes down while the list grows.

## Coming Up With The Solution

### Example 1: 3 kinds, 2 kettles, the list 3 1 3 2

Kaveri empties 2 for 3, serves 1 and 3, then empties 1 for 2: two brews. The best plan can empty 1 or 2 for 3, but it needs 1 next, so it also brews twice. There is no extra brew.

**Why this example?** A brew of the habit is extra only when some cheapest plan still holds the wish.

### Brute force

Try all `k^n` lists. With 14 kinds and 100 guests this is impossible.

### Optimal

Call each kind by its place in the order of last serving. A wish is then a place `j`, and every place is one kind, so nothing is lost. The habit always holds places 1 to `c`. For the best plan keep the least brews for every set of kinds. The cheapest sets are those with at least `i` kinds among the first `h[i]` places. A wish `j > h[c]` costs a brew, and the limits become `1, h[2] + 1, ..., h[c] + 1`. Otherwise find the first `h[i] ≥ j`, remove it, add one to the limits before it and put 1 in front. There are at most 1716 states. Run a DP over guests, state and extra brews; an extra brew happens when `c < j ≤ h[c]`.

## Writing The Solution

Read the input, call `extraBrews`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:guest-house-kettles-extra-brew-run]]

The time complexity is O(S · k · n · d), S = C(k - 1, c - 1) ≤ 1716 states and the extra space is O(S · d).

Common mistake: keeping the real names of the kinds. The state then also holds an order of up to 14 kinds.

**Rename by what the process sees, and a huge automaton becomes a small one.**

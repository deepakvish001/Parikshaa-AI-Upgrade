## Problem

**Find the largest total when the star may not bowl three overs in a row.**

```text
Input     Output
4         13
4 6 5 3
```

The first three overs cannot all go to the star. Taking overs 1, 2 and 4 gives 4 + 6 + 3 = 13.

## Understand The Problem

- `value[i]` is gained only if the star bowls over `i`.
- At most two chosen overs may be neighbours.
- Resting is always allowed and gives 0.

> **Note:** The past matters only through the length of the current spell, which can be 0, 1 or 2.

## Coming Up With The Solution

### Example 1: a weak over in the middle

Take values 9, 1, 9. The star cannot take all three, since that is three in a row. Overs 1 and 3 give 18, while overs 1 and 2 give only 10.

**Why this example?** It shows that the best choice is not always the longest spell from the start.

### Brute force

Try every set of overs and drop those with three in a row. That is 2 to the power n sets, impossible for 100000 overs.

### Optimal

Keep `rest`, `one` and `two`: the best totals when the current spell has length 0, 1 or 2. After over `i`, `rest` is the best of all three, `one` is old `rest` plus `value[i]`, and `two` is old `one` plus `value[i]`. There is no move from `two` by bowling.

## Writing The Solution

Read the input, call `bestSpell`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bowler-two-overs-then-rest-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: letting `two` grow from `two` as well, which allows any length of spell.

**When a run has a limit, the length of the run is the state.**

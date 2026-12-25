## Problem

**Count how often Caps Lock must be switched while typing the word from left to right.**

```text
Input   Output
HiaLL   3
```

The word `HiaLL` needs on for `H`, off for `i` and `a`, and on for `LL`. Starting from off, the state changes 3 times.

## Understand The Problem

- `word` has only English letters.
- Caps Lock is off before the first letter.
- A press changes the state until the next press.

> **Note:** The key stays where you leave it, so a run of capitals needs only one press.

## Coming Up With The Solution

### Example 1: a capital block in the middle

Take the word `abCDe`. For `a` and `b` the state is already off. For `C` press once. `D` needs no press. For `e` press again. The answer is 2.

**Why this example?** The block `CD` has two capital letters but costs only one press to begin and one to end.

### Brute force

Write 0 for a small letter and 1 for a capital one, put a 0 in front, and count the neighbouring places that differ. It is correct, but it builds a second list.

### Optimal

Keep `on`, which is 0 at the start, and `presses`. For every letter, check whether it lies between `A` and `Z`; this gives the state it needs. If that differs from `on`, add 1 to `presses` and set `on` to the new state.

## Writing The Solution

Read the input, call `capsPresses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:caps-lock-presses-in-lab-run]]

The time complexity is O(length of word) and the extra space is O(1) besides the input.

Common mistake: counting one press for every capital letter, or forgetting that the first letter is compared with the off state.

**Count changes of state, not capital letters.**

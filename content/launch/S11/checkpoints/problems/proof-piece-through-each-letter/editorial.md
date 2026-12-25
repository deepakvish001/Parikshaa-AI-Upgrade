## Problem

**For each position of `s`, find the shortest piece through it that is in `s` once and not in `t`.**

```text
Input   Output
abaab   3 3 2 2 3
bab
```

In `abaab` with old letter `bab`, `aa` is new and appears once, which covers positions 3 and 4. Positions 1, 2 and 5 need a piece of length 3.

## Understand The Problem

- A proof stays a proof when it grows, since a longer piece cannot appear more often.
- So for each end position only the shortest proof ending there matters.
- A proof of `p` either is one of these, or is one that starts after `p`, stretched back.

> **Note:** A piece occurs once in `s` and never in `t` exactly when it occurs once in `s#t`, where `#` is a letter used nowhere else.

## Coming Up With The Solution

### Example 1: one new letter in the middle

Take `s = aacaa` and `t = aa`. The letter `c` is a proof alone, so position 3 gets 1. Position 2 uses `ac`, position 4 uses `ca`, both of length 2. Positions 1 and 5 use `aac` and `caa`, of length 3.

**Why this example?** Positions 1 and 2 show proofs that start later and are stretched back to them.

### Brute force

Try each length and each start, and search both letters. With letters of 100000 characters this is far too slow.

### Optimal

Build a suffix automaton of `s#t` and count how often each state occurs. If the state of a prefix of `s` has count 1, its suffix link already occurs more often. So the shortest proof ending there is one longer than the longest string of that link. Then sweep `p` from left to right. Proofs that cover `p` sit in a heap by length. For proofs that start after `p`, the smallest end gives the shortest stretch, found by a suffix minimum.

## Writing The Solution

Read the input, call `proofLengths`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:proof-piece-through-each-lette-run]]

The time complexity is O((n + m) + n log n) and the extra space is O((n + m) · alphabet).

Common mistake: taking only the covering proofs. A short proof just to the right can be stretched back.

**Uniqueness grows with length, so keep only the shortest one per end and combine them by a sweep.**

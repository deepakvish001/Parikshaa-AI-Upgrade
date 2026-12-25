## Problem

**Count the neighbouring beats that have different notes.**

```text
Input   Output
ssrgg   2
```

In ssrgg the pairs are ss, sr, rg and gg. Only sr and rg differ, so the answer is 2.

## Understand The Problem

- Each letter of `s` is one beat.
- A change belongs to a pair of neighbours, so there are at most one fewer changes than beats.
- A note that returns later counts again each time it changes.

> **Note:** This is not the number of different letters. The tune abab has 2 letters and 3 changes.

## Coming Up With The Solution

### Example 1: a tune that returns

Take ppmmp. The pairs are pp, pm, mm and mp. Two pairs differ, pm and mp, so the fingers move 2 times.

**Why this example?** The note p comes back, which shows that we count moves and not different notes.

### Brute force

Build the list of all neighbouring pairs and count those with two different letters. It is O(n) but keeps a second list.

### Optimal

Start at index 1. At each index look back one place. If the two letters differ, add 1.

## Writing The Solution

Read the input, call `noteChanges`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flute-tune-note-changes-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: starting the loop at index 0 and reading `s[-1]`, which is wrong in most languages and compares the last letter in Python.

**Questions about changes are questions about neighbouring pairs.**

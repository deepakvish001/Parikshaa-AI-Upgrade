## Problem

**For each ride, count the signals checked when companies `a` and `b` take turns.**

```text
Input             Output
8 4               6
1 2 1 1 2 3 1 2   5
1 8 1 2           3
1 8 2 1           2
2 5 2 1
4 8 3 1
```

Ride 1 meets 1, 2, 1, 1, 2, 1, 2 from the two companies. The third and fourth are the same company, so she checks 6 of the 7.

## Understand The Problem

- Only signals of `a` and `b` matter.
- The ride starts with `a`, even if a signal of `b` comes first.
- The same pair may be asked with many different `l` and `r`.

> **Note:** Group equal neighbours into runs. She checks one signal of each run, but skips the first run if it belongs to `b`.

## Coming Up With The Solution

### Example 1: one rare company

Let company 5 stand at places 4 and 9, and company 7 at 1, 2, 6 and 8. On the ride 1 to 10, before place 4 there is a 7, between 4 and 9 there is a 7, and after 9 there is none. The runs are 7, 5, 7, 5. Starting with 5 she checks 3 signals, starting with 7 she checks 4.

**Why this example?** Two places were enough, though the other company has more signals.

### Brute force

Ride past each signal: up to a billion steps.

### Optimal

Walk the positions of the rarer company. For each, a binary search tells how many signals of the other company are before it. If this number grows between two neighbours, the gap holds a run. Keep prefix counts of such gaps, and each ride needs only its two ends. Do this once per distinct pair. A company with more than `S` signals is one of at most `n / S`, so the smaller lists add up to about `n · sqrt(2q)`.

## Writing The Solution

Read the input, call `signalsChecked`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:inspector-two-makers-in-turn-run]]

The time complexity is O(n · sqrt(q) · log n) and the extra space is O(n + q).

Common mistake: walking the list again for each ride of the same pair.

**Smaller side, once per pair, and the square root appears by itself.**

## Problem

**Add the highest height of every tune with a up beats and b down beats.**

```text
Input   Output
2 1     4
```

Height 1 is reached by all 3 tunes. Height 2 is reached only by up-up-down. So the sum is 3 + 1 = 4.

## Understand The Problem

- A tune is a path of `+1` and `-1` steps from `0` to `a - b`.
- The peak counts the start, so it is never negative.
- All tunes with the same beats are counted, also those that go below zero.

> **Note:** With no up beat every peak is 0.

## Coming Up With The Solution

### Example 1: more ups than downs

Take 3 up beats and 1 down beat. There are 4 tunes. Heights 1 and 2 are reached by all 4, since every tune ends at 2. Height 3 needs all ups first, which is 1 tune. It also equals `C(4, 4)`. The sum is 4 + 4 + 1 = 9.

**Why this example?** It shows both kinds of heights: those below the end and those above it.

### Brute force

Build each tune and track its highest point. With a million beats of each kind the number of tunes has about 600000 digits.

### Optimal

A peak of p is one point for every height 1 to p that is reached. So add, over every height h, the tunes that reach h. If h is at most a − b, all tunes end at or above h, so all count. Otherwise flip every beat after the first visit to h. The tune now ends at 2h − (a − b), which means it has b + h up beats. This flip can be undone, so the count is C(a+b, b+h). Both cases are C(a+b, max(a, b+h)).

## Writing The Solution

Read the input, call `peakTotal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:harmonium-tunes-highest-note-t-run]]

The time complexity is O(a + b) and the extra space is O(a + b).

Common mistake: using the flip formula for heights below the end height. There it gives too few tunes.

**A sum of maximums is a sum, over levels, of how many paths reach each level.**

## Problem

**Name the first fault of a training log by four questions in a fixed order, and give the number that belongs to it.**

```text
Input                   Output
5                       healthy 5
6 3                     broken 2
8 5 3 2 1.5 1.2         runaway 1
6 2                     bouncing 5
8 5 nan 4 inf 3         stuck 2
5 2
4 3 3 6 9
7 2
10 6 9 5 8 4 7
6 2
10 8 7.02 7.01 7 7.03
```

Run 5 is stuck: its last loss 7.03 is above half of 10, its last two losses differ by 0.03, and the flat stretch reaches back to step 2.

## Understand The Problem

- The first yes decides; later questions are not asked.
- A level piece is neither up nor down, so it makes no turn.
- `window` decides whether a run is stuck, not where the stretch begins.

> **Note:** Each name suggests a repair. Broken and runaway runs want a smaller rate, a bouncing one too, but a stuck run may want a larger rate or a better start.

## Coming Up With The Solution

### Example 1: a run of six steps

Losses 10, 9, 9.5, 9.45, 9.5, 9.48 with window 3. All finite, and 9.48 is below 10. The changes are −1, +0.5, −0.05, +0.05, −0.02: 4 turns of 4 inner steps. The run is bouncing with 4, though it is also flat at the end.

**Why this example?** Two answers would be yes, and the order picks the third question.

### Brute force

Loops for each question, and for a stuck run a fresh look for every start: with 50,000 steps up to a billion looks.

### Optimal

Test for finite numbers first, because every comparison with nan is false. Count turns from the signs of the changes: a product below 0 is a turn. For the flat stretch go from the end and keep the running largest and smallest loss. Their difference never shrinks, so the steps where it is below the limit form one block at the end, and its length gives the start.

## Writing The Solution

Read the input, call `diagnose`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) and the extra space is O(m).

Common mistake: Testing for nan only. A loss that overflowed is `inf`, which is not nan.

**Ask in order, stop at the first yes.**

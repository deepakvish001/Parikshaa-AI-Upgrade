## Problem

**Find the worth of the present moment when Zoya, a rival and the dice decide in some order, and name Zoya's next place.**

```text
Input             Output
1                 3.000000 2
7
-1 0 0 1 1 4 4
1 3 0 0 2 0 0
0 0 0 2 4 0 0
0 0 3 10 0 -2 7
```

The dice branch holds a 10, but four faces of six lead to the rival, who picks -2. Its worth is 2, so the sure 3 is better.

## Understand The Problem

- A place of the rival takes the smallest worth below it, not the mean.
- Weights are divided by their own sum, whatever it is.
- The place is `-1` when the first choice belongs to someone else.

> **Note:** The dice do not want anything. Treating them like a rival makes Zoya too careful, and treating them like a friend makes her careless.

## Coming Up With The Solution

### Example 1: a small game of two tokens

Token A leads to the dice with weights 1 and 1 and ends 6 and -2. Token B leads to the rival with ends 1 and 5. A is worth (6 - 2) / 2 = 2 and B is worth 1. Zoya moves A and expects 2.

**Why this example?** Both tokens have a good and a bad end; only the one who decides makes the difference.

### Brute force

Ask for the worth of place 0 and look through all places for its children at every question. On a chain of 40,000 places that is 1.6 billion looks, and the calls go too deep.

### Optimal

A place needs only the worths directly below it, and those have larger numbers. So walk from the last place to the first. An end takes its points. A dice place divides its sum by its weights. Then the place hands its worth to its parent, which updates its maximum, minimum or sum. At the end compare the places below `0` with a small slack.

## Writing The Solution

Read the input, call `best_turn`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Starting the maximum at 0. When every move loses points, 0 is a promise that nobody can keep.

**Work from the ends upwards, and ask at each place who decides here.**

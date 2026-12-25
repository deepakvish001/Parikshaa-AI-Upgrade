## Problem

**Add up the points of all matches from the two goal lists.**

```text
Input     Output
4         7
2 1 0 4
1 1 3 2
```

Match 1 is 2 against 1, a win for 3 points. Match 2 is 1 against 1 for 1 point. Match 3 is a loss and match 4 is a win, so the total is 7.

## Understand The Problem

- `our[i]` and `their[i]` are the two scores of the same match.
- Only the comparison matters, not how big the gap is.
- The answer lies between 0 and `3n`.

> **Note:** Winning by ten goals gives the same 3 points as winning by one.

## Coming Up With The Solution

### Example 1: three close matches

Scores are 1 against 0, 2 against 2 and 0 against 4. The first gives 3, the second gives 1, the third gives 0. The total is 4.

**Why this example?** It has one of each result, so every branch of the code is used.

### Brute force

Count wins in one loop and draws in another, then compute 3 times wins plus draws. It gives the same answer with more code.

### Optimal

Loop over the index once. If your goals are more, add 3. Else if they are equal, add 1. Otherwise add nothing.

## Writing The Solution

Read the input, call `seasonPoints`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:football-season-points-from-go-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: writing `>=` for a win, which hands 3 points to every draw.

**Parallel arrays are read with one shared index.**

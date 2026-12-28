## Problem

**Repair the rounds so that every depot without stalls moves onto its own far stall.**

```text
Input     Output
2         3.000000
4 1 2 1   9.000000
0         1
1         1.000000
2         9.000000
9         1
1
50
4 1 2 2
0
1
2
9
1
50
```

Depot 1 is empty and is also the last index, so the given program never sees it and prints `nan`.

## Understand The Problem

- There are two faults, and each one shows on different maps.
- The distances used for the farthest stall are those from the start of the round.
- One stall receives at most one depot in a round.

> **Note:** The program looks fine on most maps because a depot that starts on or near a stall usually keeps that stall. Tests with friendly starts would never show the faults.

## Coming Up With The Solution

### Example 1: two lost depots

Stalls 0, 4 and 10, depots 4, 90 and 95. All stalls go to depot 0 with squared distances 16, 0, 36. The counts are 3, 0, 0. Depot 1 takes the stall at 10, depot 2 takes the stall at 0, and depot 0 moves to the mean 4.67.

**Why this example?** It has an empty depot at the end of the list and two empty depots at once, so it shows both faults.

### Brute force

Follow the rules with plain loops and lists. It is right, but 20,000 stalls times 40 depots times 10 rounds is 8 million distances, too slow in plain Python.

### Optimal

`np.bincount(owner)` is only as long as the largest index used, so trailing empty depots are missing; `minlength=k` repairs it. After an empty depot takes a stall, set that stall's distance to -1 so the next one looks elsewhere. Take means only of depots that have stalls.

## Writing The Solution

Read the input, call `run_rounds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rounds n k d) and the extra space is O(n k).

Common mistake: Hiding the `nan` by leaving the empty depot where it was. The program then runs, but that depot may stay useless for ever.

**Count every cluster, also the ones nobody chose.**

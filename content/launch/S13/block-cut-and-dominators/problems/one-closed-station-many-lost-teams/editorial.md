## Problem

**For each crew, count the stations whose closing alone sticks at least r of its k teams.**

```text
Input       Output
7 8         1
1 2         3
1 3
2 4
3 4
4 5
4 6
5 7
6 7
2
3 2 2 5 6
2 1 3 7
```

Stations 5, 6 and 7 all depend on station 4. The first crew needs two stuck teams, and only station 4 gives that. For the second crew stations 3, 4 and 7 are enough, so the answers are 1 and 3.

## Understand The Problem

- Closing `x` also sticks a team that must go to `x`.
- A team is stuck only when all its routes pass `x`.
- The depot is never closed and never counted.

> **Note:** Station 7 has two routes, through 5 and through 6, so neither of these two alone can stick its team.

## Coming Up With The Solution

### Example 1: a line of four stations

Take the line 1, 2, 3, 4 with teams at 2, 3 and 4 and r = 2. The windows (2, 3) and (3, 4) have depths 1 and 2. The larger window (2, 4) has depth 1. So 1 + 2 - 1 = 2: stations 2 and 3.

**Why this example?** Station 2 is above both windows and must be counted once.

### Brute force

Close each station and search again. With 40000 stations and 55000 tracks this is billions of steps.

### Optimal

Take the stations in an order that follows the tracks. Hang each one below the lowest common ancestor of its feeders. Sort a crew by the walk order of this tree. A station has r teams below it when some window of r neighbours is below it. Add the depths of the common ancestors of these windows and subtract those of the windows of r + 1, because a station has one more window than it has neighbouring pairs of windows.

## Writing The Solution

Read the input, call `riskyStations`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-closed-station-many-lost-t-run]]

The time complexity is O((n + m + K) log n), K is the sum of k and the extra space is O(n + m + K).

Common mistake: adding the windows only, which counts one station many times.

**In walk order a subtree is one row, so count rows as windows minus their overlaps.**

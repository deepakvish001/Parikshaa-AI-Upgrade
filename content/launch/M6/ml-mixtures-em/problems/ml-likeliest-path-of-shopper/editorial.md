## Problem

**Find the cheapest list of corners that explains the beacons, and the first such list in dictionary order.**

```text
Input      Output
2          2500 0 0 0
2 2 3      12 1 0
100 900
200 1600
1600 200
300 1400
1400 300
0 1 0
2 1 2
-1 5
-1 7
3 -1
0
4
0 0
```

Staying in corner 0 costs 2500. Visiting corner 1 in the middle saves 1100 on the beacon but adds 2800 for the two moves.

## Understand The Problem

- One odd beacon is not enough to move the shopper.
- `-1` is a wall, not a small cost.

> **Note:** The corner that is likeliest in each minute, taken minute by minute, can give a walk that is impossible.

## Coming Up With The Solution

### Example 1: a tie seen from both ends

Three corners, every start and beacon cost 0, and only the moves 0 to 2, 1 to 0 and 2 to 1 allowed, all free. For three minutes the possible paths are 0 2 1, 1 0 2 and 2 1 0, each with cost 0. Dictionary order picks 0 2 1. A forward table that picks the smallest last corner gives 2 1 0.

**Why this example?** The two ways of settling a tie give opposite answers.

### Brute force

With 50 corners and 20,000 minutes there are 50 to the power 20,000 paths.

### Optimal

The rest of a walk depends only on the present corner. Let `rest[i]` be the cheapest way to finish from corner `i`. For the last minute it is the beacon cost. One minute earlier it is the beacon cost plus the smallest `move[i][j] + rest[j]`. Remember the smallest `j` that reaches it. Then pick the smallest best first corner and follow the notes. Every choice is the smallest one that keeps the total cheapest, which is dictionary order. NumPy does each minute as one table sum.

## Writing The Solution

Read the input, call `shopper_path`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n S^2) and the extra space is O(n S).

Common mistake: A large number for "impossible" that keeps growing. Added 20,000 times it overflows, and a value too small is passed by honest walks.

**Fill the table from the side where the tie rule ends, and walk from the side where it starts.**

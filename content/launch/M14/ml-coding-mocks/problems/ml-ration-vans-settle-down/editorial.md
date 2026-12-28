## Problem

**Run the choose-and-move rounds until no house switches or the limit is reached, and report picks, places, rounds and spread.**

```text
Input      Output
1          2 5.600000
5 2 2 10   0 0 1 1 1
0 0        0.000000 1.000000
0 2        6.000000 1.000000
4 0
4 2
10 1
0 0
1 0
```

Round 1 splits the houses two and three, the vans move to (0, 1) and (6, 1), and round 2 changes nothing. The spread is 28 / 5 = 5.6.

## Understand The Problem

- The round in which nobody switches is counted.
- An empty van keeps its place and may win houses later.
- The spread belongs to the final places, not to the places of the morning.

> **Note:** The spread can never go up from one round to the next, which is a good check while you write.

## Coming Up With The Solution

### Example 1: three houses on a road

Houses at 0, 4 and 6, vans at 0 and 2. Round 1: house 0 picks van 0, the others van 1. The vans go to 0 and 5. Round 2: the same picks, so stop. The spread is (0 + 1 + 1) / 3 = 0.666667 after 2 rounds.

**Why this example?** One move is enough here, so you can see that the second round only confirms it.

### Brute force

Three nested loops over houses, vans and numbers. With 30,000 houses, 12 vans, 3 numbers and 60 rounds that is 65 million small steps, too many for plain Python.

### Optimal

Subtract with shapes `(n, 1, d)` and `(1, k, d)` to get every difference at once, square, and add over the last axis: a table of `n` rows and `k` columns. The first van within the small margin of the row's smallest value is the pick. Counting the picks gives the houses of each van, and counting them with each number as a weight gives the sums. Divide only the vans that have houses.

## Writing The Solution

Read the input, call `settle_vans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(limit n k d) and the extra space is O(n k d).

Common mistake: Dividing by 0 for an empty van. The place becomes `nan`, or the point 0, and every later round is spoiled.

**Choose, compare, move; and decide the empty van before you write the loop.**

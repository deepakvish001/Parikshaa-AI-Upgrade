## Problem

**Turn the tag string s on a circle into t with the fewest moves, where a move changes two equal neighbouring tags.**

```text
Input    Output
6        3
LRRLRR
RRRRRR
```

Three moves are enough for the first sample, and one mark has to travel three places, so fewer moves are impossible.

## Understand The Problem

- The crates form a circle, so the last and the first are neighbours.
- A move needs two equal tags and changes both.
- The count of each letter can change, so plain counting tells nothing.

> **Note:** n is even, so odd and even positions keep alternating all the way round the circle.

## Coming Up With The Solution

### Example 1: two marks that should cross the join

Call a position marked when, after flipping every second letter, it shows L. Take 8 places with marks at 1 and 2 and targets at 7 and 8. Walking forward costs 6 steps each, 12 in all. Walking backward over the join costs 2 steps each, 4 in all. The prefix surplus is 1, 2, 2, 2, 2, 2, 1, 0. Its median is 2, and the distances from 2 add up to 4.

**Why this example?** It shows that the straight line answer can be much too big on a circle.

### Brute force

Search all tag strings reachable from s, level by level. There are 2^n strings, so it stops working near n = 20.

### Optimal

Flip the letters at every second position of s and t. Two equal neighbours become two different ones, and the move now exchanges them. So a mark steps to an empty neighbour. The numbers of marks must be equal, else -1. The flow over the edge after position i is then D[i] - c, where D is the prefix surplus and c is the same for all edges. The moves are the sum of the absolute flows, smallest when c is a median of D.

## Writing The Solution

Read the input, call `fewestPairMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crate-ring-move-in-pairs-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Forgetting that a mark may go the other way round the circle.

**When a move changes two neighbours, try reading every second position backwards.**

## Problem

**Fill in the kinds of a map's junctions when tracks mostly join particular pairs of kinds and few kinds are known.**

```text
Input                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             Output
1                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 1 2 2 0 1 2 0 0 0 2 2 0 0 1 0 1 1 1 2 2 0 1 0 2 1 1 0 1 0 2 2
3 0 40 3 3
-1 -1 1 0 0 2 -1 -1 -1 -1 1 -1 -1 -1 1 -1 -1 -1 -1 -1 -1 -1 0 2 -1 2 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1
160
9 30 7 37 17 29 4 29 4 37 10 25 2 9 28 34 10 27 14 27 31 37 5 19 1 14 4 11 2 15 1 19 5 14 7 20 7 22 2 16 22 29 3 20 14 25 8 9 23 30 26 28 9 36 14 28 3 18 19 27 23 33 24 25 24 28 5 36 12 20 16 36 1 30 28 36 20 37 15 21 17 35 6 33 7 35 3 31 25 26 15 30 20 29 6 8 5 24 2 6 2 27 18 22 15 36 16 26 21 26 8 28 9 33 10 28 13 35 0 9 15 33 11 20 32 34 2 23 0 39 9 19 14 38 25 30 19 25 5 8 32 33 34 38 25 34 26 38 30 39 7 18 6 30 13 37 6 21 27 30 23 36 2 38 7 12 24 27 17 18 25 33 6 36 19 23 23 24 7 17 23 26 5 21 19 32 7 11 11 37 11 13 16 34 5 33 28 33 18 37 12 37 6 19 16 30 16 21 6 14 18 35 15 26 3 13 27 33 9 26 12 35 29 35 31 35 29 37 0 38 9 24 2 28 0 16 24 35 13 29 0 32 25 36 0 5 11 31 10 38 1 26 21 28 17 37 2 5 3 11 12 13 26 32 13 18 1 10 9 34 9 21 21 32 11 12 20 22 10 16 10 32 36 38 4 17 13 31 4 7 12 39 6 10 6 34 20 31 15 34 3 12 34 39 7 31 1 8 21 38 16 19 1 24 16 24 8 39 1 36
```

Almost every track follows the plan, so the three kinds form clean groups and a few readable names are enough.

## Understand The Problem

- The plan is hidden: it has to be learnt from each map again.
- A kind may be joined mostly to itself; the method must allow both.
- Readable junctions give names, but the tracks give the groups.

> **Note:** More rounds of asking the neighbours do not help. After two steps the kind is right again and after three it is wrong, so an average over many steps blurs everything.

## Coming Up With The Solution

### Example 1: two villages of friends

Kinds 0 and 1 are joined only to each other: 0 to 1, 1 to 2, 2 to 3, 3 to 0 are tracks, with junctions 0 and 2 of kind 0. The vector (1, -1, 1, -1) summed over neighbours gives (-2, 2, -2, 2): it is an eigenvector with value -2. Its signs are exactly the two kinds.

**Why this example?** The useful eigenvalue is negative, so taking only the largest ones would miss it.

### Brute force

Guess all kinds from shared neighbours, count which kind leads to which, and correct the guesses until they settle. It is good on small maps; on large ones a poor start can lead it astray.

### Optimal

Write the map as a matrix and scale it by the numbers of tracks. Without chance it would have only k patterns, one value for each kind, so its k eigenvectors with the largest values in size carry the kinds. Each junction becomes a point with k numbers. Start one centre for each kind at the average of its readable junctions, then move points and centres in turn.

## Writing The Solution

Read the input, call `junction_kinds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^3) and the extra space is O(n^2).

Common mistake: Sorting the eigenvalues from the top and dropping the negative ones. A pair of different kinds is seen precisely there.

**Ask where a node's edges lead, not what its neighbours are.**

## Problem

**Find the fewest lane walks that let the postman visit every house with letters, starting at house 1.**

```text
Input         Output
7 2           7
1 1 2 2 3 6
4 7
```

Lanes to houses 2, 4, 3, 6 and 7 are needed. Going to 4 and back costs 4, then 3 walks reach house 7, for a total of 7.

## Understand The Problem

- Every lane counts 1 in each direction.
- The walk ends anywhere.
- A letter for house 1 needs no walking.

> **Note:** A lane with no letter house below it is never worth walking.

## Coming Up With The Solution

### Example 1: two branches of different depth

Lanes go 1-2, 2-3, 1-4, and letters are at houses 3 and 4. All three lanes are needed. Visit 4 first and come back, then go to 3: 2 + 2 = 4 walks, which is 2 * 3 - 2.

**Why this example?** It shows that the deepest house should be the last one.

### Brute force

Search all states of position and visited letter houses. The number of sets doubles with every letter house.

### Optimal

A lane is needed when some letter house lies below it. Every needed lane must be walked down, and back up unless the walk ends below it. The walk can end at one house only, so the lanes we save are those on one path from house 1. Save the longest such path, to the deepest letter house. Mark the letter houses, go from n down to 2, mark the parent of every marked house and count one lane. The answer is twice the count minus the deepest letter depth.

## Writing The Solution

Read the input, call `shortestWalk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:postman-tree-walk-without-retu-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: returning to house 1 and giving twice the number of lanes.

**A walk that need not return saves exactly one path: take the longest.**

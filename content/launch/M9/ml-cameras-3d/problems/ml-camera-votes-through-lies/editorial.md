## Problem

**Try samples of 4 matches in order, let all matches vote, stop when enough samples were seen, and fit the voters again.**

```text
Input               Output
1                   2 5 5 5
6 6 2 0.5 10 0.05   12.000000 8.000000
0 0 5 1             5.000000 -4.000000
10 0 15 1
10 10 15 11
0 10 5 11
20 5 25 6
5 20 50 1
0 1 2 5
0 1 2 3
1 2 3 4
3 0 1 2
0 2 4 3
4 3 2 1
7 7
0 -5
```

5 of 6 matches agree. After 5 samples the chance of having seen only bad ones is 0.0372, below the allowed 0.05.

## Understand The Problem

- A least-squares fit on all matches would be ruined by 1 big lie; votes only count who is near.
- A skipped sample is still a sample: it uses up one of the $i$ tries.
- $c > 0$ means that the spot is in front of the camera.

> **Note:** The power 4 is the size of a sample. A model that needs only 2 matches would find a clean sample much sooner.

## Coming Up With The Solution

### Example 1: half of the matches lie

With $w = 0.5$ a sample is clean with chance 0.0625. For a miss of 0.05 we need $0.9375^i \le 0.05$, so 47 samples. With $w = 0.8$ it is 6.

**Why this example?** It shows why the first good sample cuts the work so sharply.

### Brute force

Solve 8 equations and loop over the matches for each sample. With 20 million pairs of sample and match, plain Python is far too slow.

### Optimal

Write the fourth spot as a sum of the first three. Its weights are quotients of the areas $D$ in each photo, and their ratio gives the matrix without solving equations. Compute blocks of samples together, then read the vote counts in order, so that the stop rule sees them one at a time.

## Writing The Solution

Read the input, call `elect_matrix`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(i · n) for i samples looked at and the extra space is O(n).

Common mistake: Testing the distance only. A matrix also has a picture for spots behind the camera, and it can fall exactly on a match.

**Let few matches propose, let all matches vote, and let the votes say when to stop.**

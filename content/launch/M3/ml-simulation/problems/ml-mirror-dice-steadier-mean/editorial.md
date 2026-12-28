## Problem

**Guess the mean score once with mirrored pairs and once with fresh rounds, at the same cost, and give the honest error of each.**

```text
Input       Output
1           5.000000000 0.000000000 4.000000000 1.779513042
2 1 1 0 0
10
0.1
0.4
0.1
0.4
0.2
0.9
```

A straight score makes every pair average 5, the true mean, so two pairs already hit it. Four plain rounds are still 1 away.

## Understand The Problem

- The mirror changes **every** number of the round, not only one.
- The pairs give `m` values, the plain way `2m`; both cost `2m` rounds.
- An error of 0 is possible and right.

> **Note:** The spread of a pair's average depends on how the two halves move together. If they move against each other, it shrinks below that of two free rounds. If they move together, it grows, up to the spread of one single round.

## Coming Up With The Solution

### Example 1: a curve that rises

Take $\text{game}(x) = x^2$ and `u` = 0.2, 0.6. The pairs are 0.04 with 0.64 and 0.36 with 0.16, so the values are 0.34 and 0.26. The mean is 0.30 and the error 0.04; the true mean is 1/3.

**Why this example?** The single scores run from 0.04 to 0.64, but the pair averages lie close together.

### Brute force

Play round by round with loops. It is right, but the game is called for one row at a time.

### Optimal

`1 - u` mirrors the whole table. Call the game twice, average the two arrays row by row, and only then measure the spread, with `ddof=1`, and divide by the root of `m`. The plain way does the same with its `2m` scores.

## Writing The Solution

Read the input, call `mirror_and_plain`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m d) and the extra space is O(m d).

Common mistake: Putting all `2m` scores of the mirror way into one array. The mean is right, but the error then says nothing about how the pairs cancel.

**Mirror when the score only rises or only falls; count pairs, not rounds.**

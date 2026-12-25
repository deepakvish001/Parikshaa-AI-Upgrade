## Problem

**Count the ways to group n songs into k ragas so that any d songs in a row differ.**

```text
Input   Output
5 4 2   6
```

In sample 1 one pair of songs must share a raga, and it cannot be a neighbouring pair: 10 - 4 = 6 pairs.

## Understand The Problem

- A plan only says which songs share a raga.
- Exactly k ragas must be used.
- With d = 1 there is no restriction at all.

> **Note:** When the concert is shorter than d, the only plan gives every song its own raga, so k must equal n.

## Coming Up With The Solution

### Example 1: five songs, d equal to three

Take 5 songs, 4 ragas and d = 3. The first 2 songs open 2 groups. Each later song is blocked from the groups of the last 2 songs. This equals splitting 3 songs into 2 groups, which has 3 ways: the shared pair is songs 1 and 4, 1 and 5, or 2 and 5.

**Why this example?** The three pairs can be listed by hand and match the formula.

### Brute force

Give groups song by song and count. The number of plans grows like the Bell numbers, hopeless beyond about 15 songs.

### Optimal

Add songs in order. The first d-1 songs each open a new group. Every later song sees d-1 different groups in the songs just before it, and they are closed to it. If g groups exist, it has g-(d-1) old choices or one new group. This is exactly the rule of splitting without any restriction into g-(d-1) groups. So the answer is S(n-d+1, k-d+1). A single such number needs no table: S(N,K) is the sum of (-1)^i (K-i)^N / (i! (K-i)!), found with fast powers in O(K log N).

## Writing The Solution

Read the input, call `countPlans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:songs-spaced-ragas-radio-night-run]]

The time complexity is O(k log n) and the extra space is O(k).

Common mistake: building the whole table up to n, or forgetting the cases k < d and n < d.

**If a rule always blocks the same number of choices, subtract them and the rule disappears.**

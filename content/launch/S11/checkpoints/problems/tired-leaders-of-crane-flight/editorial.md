## Problem

**For every asked minute, find the crane that leads.**

```text
Input        Output
3 5          2 1 3 -1 1
3 1 2
4 8 9 11 1
```

Round 1 lasts 6 minutes, round 2 lasts 3 and round 3 lasts 1.

## Understand The Problem

- A turn lasts as long as the current strength.
- The line keeps its order, so it works in rounds.
- There can be billions of turns.

> **Note:** In round `r`, crane `i` leads `s[i] - r + 1` minutes if `s[i] ≥ r`, else not at all.

## Coming Up With The Solution

### Example 1: two cranes

Strengths 2 and 3. Round 1 has 2 and then 3 minutes, round 2 has 1 and 2, round 3 has 0 and 1. Minute 7 is in round 2, which starts after minute 5. Its second minute falls to crane 2.

**Why this example?** It shows the two searches: first the round, then the place in the line.

### Brute force

Simulate every turn. With 40000 cranes of strength 200000 there are 8·10^9 turns.

### Optimal

The first r rounds give each crane with s ≤ r all its s(s+1)/2 minutes, and each stronger crane r·s - r(r-1)/2. With sorted strengths and prefix sums this total takes one binary search, so the round of t takes two nested searches. Now answer the questions in order of round. A Fenwick tree over line positions stores the count and strength sum of cranes still flying, which gives the minutes of any prefix in round r. Remove a crane once r passes its strength, and descend the tree to the first prefix that reaches the remaining minutes.

## Writing The Solution

Read the input, call `leaders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tired-leaders-of-crane-flight-run]]

The time complexity is O((n + q) log n + q log S), S is the largest strength and the extra space is O(n + q).

Common mistake: forgetting that a turn includes its last minute.

**Find the round first, then the position.**

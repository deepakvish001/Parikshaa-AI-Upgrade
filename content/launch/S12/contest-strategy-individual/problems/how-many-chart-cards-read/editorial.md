## Problem

**Decide how many cards to read so that solving afterwards gives the best result.**

```text
Input   Output
5 20    3 43 5
1 9
2 8
6 1
1 2
1 3
```

Only after reading all five cards do three solves fit.

## Understand The Problem

- Reading comes first and is never free.
- Only read cards can be solved.
- Penalty counts from minute 0, so the reading time enters every solve.

> **Note:** The number solved goes up and down as k grows, so every k must be checked.

## Coming Up With The Solution

### Example 1: a cheap card at the bottom

Take T = 10 and cards (1, 8), (1, 2), (1, 2). With k = 1 one card fits, finishing at 9. With k = 3 the two short ones finish at 5 and 7, so two cards with penalty 12.

**Why this example?** Reading a card can cost little and replace a long solve.

### Brute force

For each k, sort the read cards and take the shortest first. That is more than a billion steps for 50000 cards.

### Optimal

For a fixed k, solve the shortest read cards first. Keep the read cards in a segment tree ordered by solve time. A node holds the count, the total time and the sum of finishing times if it were run from time 0. Joining left and right adds `left.sum · right.count`. Walk down while the time `T − reading` allows, then add `count · reading` to the penalty.

## Writing The Solution

Read the input, call `planReading`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:how-many-chart-cards-read-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: stopping as soon as the count drops, or forgetting the reading time in the penalty.

**Order-dependent sums join well in a segment tree.**

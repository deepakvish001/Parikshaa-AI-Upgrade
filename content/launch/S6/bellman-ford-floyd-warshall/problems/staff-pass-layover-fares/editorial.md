## Problem

**Answer cheapest fare questions where changes of planes are allowed only at airports 1 to t.**

```text
Input    Output
4 5 3    20
1 2 4    8
2 3 4    2
1 4 1
4 3 1
1 3 20
1 3 0
1 3 2
1 3 4
```

The same pair is asked three times. The fare is 20 with no change, 8 once airport 2 is open, and 2 once airport 4 is open.

## Understand The Problem

- `t` limits only the airports in the middle of a trip, not its two ends.
- Level 0 means the direct flight or nothing.
- A trip from an airport to itself costs 0 at every level.

> **Note:** The limit is on numbers, and the all-pairs table adds middle stops in number order. That is no accident to waste.

## Coming Up With The Solution

### Example 1: the level matters

Take 3 airports with flights 2 to 1 for 3, 1 to 3 for 3 and 2 to 3 for 9. A level 0 pass pays 9 from 2 to 3. A level 1 pass may change at airport 1 and pays 6.

**Why this example?** It shows one airport opening and one answer changing because of it.

### Brute force

For each question, search the network again using only allowed changes. With 50000 questions and 5000 flights this is far beyond the time limit.

### Optimal

Start the table with direct flights, which is the answer for level 0. Allowing airport k as a middle stop, for every pair, turns the table for level k - 1 into the table for level k. So sort the questions into buckets by t, and after step t answer the whole bucket from the table. One run of n cubed serves every level.

## Writing The Solution

Read the input, call `passFares`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:staff-pass-layover-fares-run]]

The time complexity is O(n³ + q) and the extra space is O(n² + q).

Common mistake: running the whole table first and then answering. The information about each level is gone by then, and every answer comes out as if t were n.

**The all-pairs table after k steps is itself an answer: paths through the first k nodes only.**

## Problem

**Find all students from whom every remembered minute comes out exactly right.**

```text
Input   Output
5 5 2   2
1 2     2 4
2 3
3 4
4 1
4 5
1 1
3 1
```

In sample 1, students 2 and 4 are one friendship away from both 1 and 3. Every other student is at distance 0 or 2 from one of them.

## Understand The Problem

- The minute of first hearing is the shortest number of friendships.
- A student at minute `0` is the starter himself.
- A student the news cannot reach can never fit.

> **Note:** "First heard" means exactly the shortest distance. A longer walk, even by two, does not count.

## Coming Up With The Solution

### Example 1: a row of friends

Take friends in a row 1-2-3-4-5, with student 1 saying minute 2 and student 5 saying minute 2. From 1 only student 3 is at distance 2. From 5 only student 3 is at distance 2. So the answer is student 3.

**Why this example?** Each memory alone leaves a set, and the answer is what is common to all sets.

### Brute force

Start from every student and spread the news: 100000 searches, each over 100000 friendships. Far too slow.

### Optimal

The distance between two students is the same in both directions. So do the searching from the `k` students who remember, at most 8 of them. In search `j`, give a mark to every student at distance exactly `d_j`. After all searches, the students with `k` marks are the possible starters. Reading them in number order gives the required order.

## Writing The Solution

Read the input, call `possibleStarters`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:who-started-the-canteen-news-run]]

The time complexity is O(k · (n + m)) and the extra space is O(n + m).

Common mistake: accepting students who reach the speaker sooner than the remembered minute.

**When the unknowns are many and the clues are few, search from the clues.**

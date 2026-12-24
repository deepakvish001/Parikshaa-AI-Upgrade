## Problem

**Keep live scores with a size limit and a lifetime, and answer reads and counts.**

```text
Input      Output
2 10 8     50
S 0 1 50   -1
S 2 2 60   1
R 5 1      -1
S 6 3 70   0
R 7 2
C 10
R 10 1
C 16
```

Matches 1 and 2 are saved and 1 is read. Saving match 3 finds the app full and removes match 2. At time 10 match 1 is stale, so one score is left, and at time 16 none.

## Understand The Problem

- Stale scores go first, at the start of every call.
- The least recently used score goes only when a new match arrives at a full app.
- A read refreshes the use, not the life.

> **Note:** A score saved at time 0 with life 10 is gone at time 10, not at 11.

## Coming Up With The Solution

### Example 1: stale before full

With room for 2 and life 3, save match 1 at time 0 and match 2 at time 2. At time 3 save match 3. Match 1 is stale and leaves, so match 2 stays.

**Why this example?** It shows that removing stale scores comes before removing a live one.

### Brute force

Keep one list and walk all of it on every call. With 20000 scores and 20000 calls this is hundreds of millions of steps.

### Optimal

Keep a map and two chains: one in order of use, one in order of saving. All lives are equal, so the save chain is also the order of going stale. At the start of a call, pop from its front while stale. On a new match at a full app, pop the front of the use chain. Every removal takes the score out of both chains. Each score is removed once.

## Writing The Solution

Make one `LiveScores`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:live-scores-that-go-stale-run]]

The time complexity is O(q) and the extra space is O(q).

Common mistake: letting a read change the save order, or checking staleness only for the match asked about.

**Two different orders need two chains.**

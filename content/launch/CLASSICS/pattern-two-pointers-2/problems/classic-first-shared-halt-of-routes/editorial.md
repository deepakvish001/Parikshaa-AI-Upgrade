## Problem

**Find the first halt of route A that route B also visits, or 0.**

```text
Input           Output
1               3
7 1 7
2 3 4 5 6 4 3
```

Route A is 1, 2, 3, 4, 5, 6 and then 4 again, so it enters its circle at halt 4. Route B is 7, 3, 4, which also enters at halt 4. Before the circle A needs three steps and B needs two, so A moves one step first. Then they meet at halt 3.

## Understand The Problem

- `nxt[h]` is the only next halt of `h`, and `0` ends the road.
- Once two routes meet, they stay together for ever.
- The answer is the first shared halt in the order of route A, which matters when the routes enter a circle at different halts.

> **Note:** Both walks end either at `0` or in one circle, and never anything else.

## Coming Up With The Solution

### Example 1: two routes on one circle

Take halts 1 to 6 where 1 goes to 3, 2 goes to 4, and 3, 4, 5, 6 form a circle 3, 4, 5, 6, 3. Route A starts at 1 and enters at 3. Route B starts at 2 and enters at 4. The circles are the same, so they share halts, and the first one for A is 3.

**Why this example?** The entries differ, yet the routes share the whole circle. A solution that only compares entries fails here.

### Brute force

Write every halt of route B into a set, then walk route A until you find one. It is fast, but it needs memory for up to n halts. Walking route B again for every halt of A instead is about n times n steps.

### Optimal

First find where each route enters its circle with slow and fast pointers. If only one route has a circle, they share nothing. If the entries are the same, or both are 0, count the steps of each route up to the entry, move the longer route ahead by the difference, and walk both until they are equal. If the entries differ, walk the circle from A's entry. If you meet B's entry, the answer is A's entry, else 0.

## Writing The Solution

Read the input, call `firstShared`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-first-shared-halt-of-r-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: returning the entry when the routes joined earlier. Another one is returning 0 when the two entries differ.

**Loops split the question into three cases, and each needs only pointers.**

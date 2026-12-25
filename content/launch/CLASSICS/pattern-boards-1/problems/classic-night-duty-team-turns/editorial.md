## Problem

**Hand out all teams of k letters in dictionary order, one call at a time, and tell whether any is left.**

```text
Input   Output
abcd    ab
2       yes
NHNNH   ac
        ad
        yes
```

From ab the second letter moves to c and then to d. After ad it cannot move, so the first letter moves. Only three teams were asked for here.

## Understand The Problem

- A team is a set of k letters, written in alphabetical order.
- `hasNext()` does not use up a team.
- After the end, every call keeps answering `-` or `no`.

> **Note:** 26 students and k = 13 give more than ten million teams, but at most 20000 calls are made.

## Coming Up With The Solution

### Example 1: teams of three from five

Take abcde with k = 3. The indices start as 0 1 2. The last one moves: abd, abe. Now it is at its limit 4, so the middle one moves and the last follows: acd, ace, then ade. Then the first one moves: bcd.

**Why this example?** It shows each of the three places moving, and how the later places are reset.

### Brute force

Build all teams in the constructor and walk along the list. Each call is cheap, but building millions of teams costs far too much time and memory.

### Optimal

Treat the k indices like a counter. Index `i` can be at most `n - k + i`. Take the rightmost index below its limit, add 1, and put every later index right after it. Do this step just after handing out a team, so `hasNext()` is only a flag.

## Writing The Solution

Make one `DutyList`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-night-duty-team-turns-run]]

The time complexity is O(k) a call and the extra space is O(k).

Common mistake: checking only the first index in `hasNext()`, which says no while teams are still waiting.

**An iterator needs only the current state and a rule for the next one.**

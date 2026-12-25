## Problem

**Find the quickest walk in which two lanes in a row never belong to the same club.**

```text
Input      Output
4 5        7
1 2 2 1
2 4 2 1
2 3 1 2
3 4 4 1
1 4 10 3
```

The shortest way repeats club 1, so the walk has to go round through stall 3 and takes 7 minutes.

## Understand The Problem

- The rule looks only at two lanes that follow each other.
- A walk may visit a stall many times, so turning back can be useful.
- Times can pass 2^31 − 1.

> **Note:** What you can do next depends on where you are and on the club you just used.

## Coming Up With The Solution

### Example 1: the slower arrival that saves the day

Meera can reach a stall in 3 minutes by club 5, in 4 minutes again by club 5, and in 9 minutes by club 8. The only lane onward belongs to club 5. The arrivals of 3 and 4 minutes are useless for it, and the 9 minute one is the one to use.

**Why this example?** It shows that the second arrival worth keeping is not the second fastest, but the fastest with another club.

### Brute force

One state per stall and club is correct. But a stall with 25000 lanes can be entered by 25000 clubs, and each state looks at every lane again: hundreds of millions of checks or more.

### Optimal

At one stall, take the fastest arrival, by club p. It can continue on every lane except those of club p. Take also the fastest arrival with a club other than p. It covers the lanes of club p, and it is at least as fast there as any arrival left out. So two arrivals are enough. Run Dijkstra on pairs of time, stall and club. Skip an entry if the stall was opened twice, or once with the same club. Every lane is then looked at most twice from each end.

## Writing The Solution

Read the input, call `quickestWalk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fest-night-never-same-club-twi-run]]

The time complexity is O((n + m) log m) and the extra space is O(n + m).

Common mistake: marking a stall as done after its first arrival, as in plain Dijkstra.

**When a rule depends on the last step, keep the best two answers with different last steps.**

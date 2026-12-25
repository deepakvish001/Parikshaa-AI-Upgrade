## Problem

**Find the fastest trip from 1 to n with at most one place where a toll road follows a toll road.**

```text
Input       Output
5 7         4
1 2 1 1
2 3 1 1
3 4 1 1
4 5 1 1
2 4 10 0
1 5 100 0
3 5 2 0
```

Two toll roads with the pass and one free road give 4 minutes.

## Understand The Problem

- Roads are one way and may be used again.
- A toll followed by a toll spends the single pass.
- Three tolls in a row contain two such places.

> **Note:** The best way to a junction is not one number: how you arrived matters.

## Coming Up With The Solution

### Example 1: saving the pass

Toll roads 1 to 2 and 2 to 3, each 1 minute, then tolls 3 to 4 and a free road 1 to 3 of 5 minutes. Using the pass early reaches 3 in 2 minutes but cannot take another toll. The free road reaches 3 in 5 with the pass still unused.

**Why this example?** A later step can be possible only from the slower arrival.

### Brute force

Relax all roads again and again until nothing changes. On a long route this is billions of steps.

### Optimal

Each state is (junction, last road toll, pass used), at most 4 per junction. From a state, a toll road after a toll road needs an unused pass and uses it. All weights are positive, so Dijkstra is right, and the first time junction n leaves the heap is the answer.

## Writing The Solution

Read the input, call `quickestTrip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cab-route-no-two-tolls-togethe-run]]

The time complexity is O((n + m) log(n + m)) and the extra space is O(n + m).

Common mistake: Keeping one distance for each junction. A faster arrival then hides a more useful one.

**If a rule looks at history, put that history in the state.**

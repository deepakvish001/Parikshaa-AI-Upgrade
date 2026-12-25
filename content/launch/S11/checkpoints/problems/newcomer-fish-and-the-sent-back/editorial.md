## Problem

**For each question find how many fish cannot be placed after t newcomers of mask m arrive.**

```text
Input   Output
3 2 3   1
2 1 4   3
1 3     1
3 1
1 0
2 2
4 3
```

Tank 0 has room 2 and gets 3 fish that can live only there, so 1 fish is already short. Newcomers change only the sets that contain all of their tanks.

## Understand The Problem

- This is a flow from groups to tanks, but only its value is asked.
- By Hall's theorem the fish left over equal the largest shortage of a set of tanks.
- The empty set has shortage 0, so answers are never negative.

> **Note:** A flow run for each question would be far too slow.

## Coming Up With The Solution

### Example 1: two tanks, three kinds of fish

Take rooms 1 and 1, one fish for tank 0 only and one for either tank. Sets: tank 0 has 1 fish and room 1, both tanks have 2 fish and room 2, so nothing is sent back. Add 1 newcomer for tank 0: tank 0 now has 2 fish and room 1, so 1 is sent back.

**Why this example?** It shows that only sets holding the newcomers' tanks change.

### Brute force

For a question, try every set of tanks and add up the fish inside. That is billions of steps over all questions.

### Optimal

A set `S` of tanks must hold every fish whose mask is inside `S`, so at least `need(S) - room(S)` are sent back, and Hall's theorem says the largest such value is enough. Compute `need(S)` for all `S` with a sum over subsets. Newcomers add `t` to `need(S)` exactly when `m` is inside `S`. So the answer is `max(best, best_over_supersets(m) + t)`, where `best` is the largest shortage of all. A second pass, from supersets down to subsets, gives the value for every `m` at once. Each question is then answered in one step.

## Writing The Solution

Read the input, call `sentBack`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:newcomer-fish-and-the-sent-bac-run]]

The time complexity is O(k · 2^k + g + q) and the extra space is O(2^k).

Common mistake: Looking only at the set `m` itself, or forgetting an old shortage in other tanks.

**Hall turns a placing question into a maximum over sets, and SOS answers all sets together.**

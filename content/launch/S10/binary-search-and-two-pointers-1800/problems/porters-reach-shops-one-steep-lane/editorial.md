## Problem

**Find the smallest stamina that lets at least `p` sacks arrive, with a ramp on one lane.**

```text
Input     Output
4 3 3     7
2 0 1 0
0 1 0 2
1 2 5
3 4 7
2 3 9
```

At x = 7 the groups {1, 2} and {3, 4} send 1 sack each. The ramp on 2-3 makes one group with 3 porters and 3 wanted sacks, so the answer is 7.

## Understand The Problem

- A group of connected stalls delivers the smaller of its porters and its wanted sacks.
- The ramp joins at most two groups.
- A larger `x` keeps every open lane, so it never delivers less.

> **Note:** The gain of the ramp is not the size of the joined group. It is what the joined group sends minus what the two sent alone.

## Coming Up With The Solution

### Example 1: one side has porters, the other shops

Three stalls: porters 4, 0, 1 and wanted 0, 1, 5. With lanes closed, stall 3 sends 1. A ramp from 1 to 2 adds 1. A ramp from 1 to 3 gives porters 5 and wanted 5, so it sends 5 and adds 4.

**Why this example?** It shows that the ramp must be chosen by its gain.

### Brute force

Try each stamina from the smallest, and each lane as the ramp with a new search. This costs about m times m times n, far too slow.

### Optimal

Delivery only grows with `x`, so binary search over 0 and the sorted slopes. For one `x`, join the open lanes with a disjoint set, total porters and wanted sacks per group, and add the smaller values. Then look once at every lane whose ends are in different groups, compute the gain in O(1) and keep the largest. Each test is O(n + m).

## Writing The Solution

Read the input, call `leastStamina`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:porters-reach-shops-one-steep-run]]

The time complexity is O((n + m) log m) and the extra space is O(n + m).

Common mistake: putting the ramp on the gentlest closed lane, or forgetting that 0 can be the answer.

**One free edge is cheap to check: try all of them against the groups.**

## Problem

**Choose the cheapest set of staffed towers so that every tower has staff within two hand-overs.**

```text
Input          Output
6              14
1 1 2 3 3 5
10 3 4 9 9 9
```

Tower 1 must be staffed because it hands to itself. Staffing tower 3 then covers the rest.

## Understand The Problem

- Safety looks forward along the hand-overs, never backwards.
- Every tower has one next tower, so the map is some loops with trees hanging on them.
- A tower that hands to itself needs staff.

> **Note:** The number that matters for a tower is how far ahead its first staffed tower is: 0, 1 or 2.

## Coming Up With The Solution

### Example 1: a short tail on a loop

Loop 1 and 2, tower 3 hands to 1. Costs 6, 4, 1. Staff tower 2 for 4: tower 1 is one away, and tower 3 is two away. So the answer is 4, although tower 3 is cheaper but covers nothing else.

**Why this example?** It shows that a cheap leaf is often useless, because nobody reaches backwards.

### Brute force

Try every set of towers. With 50000 towers that is 2^50000 sets.

### Optimal

For each tower keep three costs for its tree: distance 0, 1 and 2. A tower that hands into `p` must have distance 0 or one more than the distance of `p`. So distance 0 adds the smaller of the child's 0 and 1, distance 1 adds the smaller of 0 and 2, and distance 2 adds only the child's 0. Finish towers from the leaves. On a loop, fix the distance of one tower to 0, 1 and 2 in turn, walk the loop backwards with the same rule, and keep the cheapest.

## Writing The Solution

Read the input, call `cheapestStaff`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:night-staff-within-two-handove-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: treating a loop as a line and forgetting the link from the last tower to the first.

**One next node each means trees plus loops: solve the trees, then try the few states of one loop node.**

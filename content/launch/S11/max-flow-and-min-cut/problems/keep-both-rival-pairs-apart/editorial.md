## Problem

**Lock the cheapest set of doors so that a cannot reach b and x cannot reach y.**

```text
Input     Output
6 5       5
1 2 3 4
1 5 4
3 5 4
5 6 5
6 2 4
6 4 4
```

In the first sample the door between 5 and 6 has all of 1 and 3 on one side and all of 2 and 4 on the other. One door of cost 5 settles both quarrels.

## Understand The Problem

- Only two pairs of rooms have to be apart.
- One locked door may serve both quarrels and is paid once.
- Two of the four rooms may be the same room, such as `a` = `x`.

> **Note:** Neither quarrel can be solved alone first: the best doors for one may be bad for the other.

## Coming Up With The Solution

### Example 1: the two orientations

Take 4 rooms with doors 1-3 of cost 1, 2-4 of cost 1, 1-4 of cost 10 and 2-3 of cost 10, and pairs (1, 2), (3, 4). Putting 1 with 3 cuts the two doors of cost 10, so 20. Putting 1 with 4 cuts the two doors of cost 1, so 2.

**Why this example?** The better side for room 1's partner is not the first one you try.

### Brute force

Try every set of doors and check the two pairs. With 3000 doors this is 2^3000 sets.

### Optimal

After locking, the rooms fall into connected groups. Give each group a side, so that a and b differ and x and y differ. With two pairs this is always possible: the groups that must differ cannot form a triangle. Merging groups of one side never needs more locks. So in an optimal answer, a shares a side with x or with y. For the first case add a source joined to a and x and a sink joined to b and y with huge capacity, and find the maximum flow. Repeat with x and y swapped. The smaller flow is the answer. If a room lands on both source and sink, that case gets a huge value and loses.

## Writing The Solution

Read the input, call `cheapestSeparation`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:keep-both-rival-pairs-apart-run]]

The time complexity is two maximum flows and the extra space is O(n + m).

Common mistake: adding the two separate minimum cuts. Doors used by both are then paid twice, and cheaper shared doors are missed.

**With two pairs, guess which ends go together, and each guess is one ordinary cut.**

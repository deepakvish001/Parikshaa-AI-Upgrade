## Problem

**Seat all members in a circle of today's friends, with partners side by side.**

```text
Input    Output
6 10 1   3 2 1 5 4 6
1 2
2 3
1 4
2 4
1 5
3 5
4 5
2 6
3 6
4 6
4 5
```

Members 2 and 5 have 4 + 3 = 7 friends, and 7 is n + q, so they can be introduced. More introductions follow. The printed circle uses none of them.

## Understand The Problem

- The introductions are only a promise about the input. The circle may not use them.
- The order of the introductions does not change the final result.

> **Note:** Some members can have very few friends today, so a walk from friend to friend gets stuck.

## Coming Up With The Solution

### Example 1: one step back

Take n = 5, q = 0 and the circle 1 2 3 4 5, where 5 and 1 lose their friendship. Read it as a line from 1 to 5. If 3 is a friend of 5 and 4 is a friend of 1, turn 1 2 3 around: 3 2 1 4 5. The new neighbours are 1-4 and 5-3.

**Why this example?** Only one pair leaves the circle besides the broken one, and both new pairs are older friends.

### Brute force

Try all circles. For 200 members this never ends.

### Optimal

Play all introductions and number them. Now all are friends, so any circle with the partners together works. Take away the introductions from the last to the first. Say number `t` was between `u` and `v`, and they sit side by side. Read the circle as a line from `v` to `u`. It has `n - 1` places between neighbours. A place `x`, `y` is good if `x` knew `u` and `y` knew `v` before `t`. The friends of `u` and `v` were at least `n + q` together, so at least `q + 1` places are good. One of them is not a partner pair. Turn the part `v ... x` around.

## Writing The Solution

Read the input, call `seatCircle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:club-dinner-circle-before-intr-run]]

The time complexity is O(n^3) at most, far less in practice and the extra space is O(n^2).

Common mistake: repairing the circle with today's friends at once. The count only works for the moment just before each introduction.

**If a rule builds up to an easy case, solve the easy case and undo the rule step by step.**

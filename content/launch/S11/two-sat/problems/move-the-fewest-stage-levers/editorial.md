## Problem

**Move as few levers as possible, at least one, so that every rule still holds.**

```text
Input   Output
4 4     2
1111    1 2
1 -2
2 -1
3 3
4 -1
```

Moving lever 1 breaks `1 -2` unless lever 2 moves too, and the other way round. So 1 and 2 form one group. Lever 3 has a rule of its own that forbids moving it.

## Understand The Problem

- A rule with exactly one true side today can only break when that side's lever moves.
- A rule with two true sides breaks only if both its levers move.
- A rule with no true side cannot exist, because today's setting is safe.

> **Note:** Today's setting is a gift: you never have to decide satisfiability, only which levers can move together.

## Coming Up With The Solution

### Example 1: a chain with a lock

Levers all up, rules `1 -2`, `2 -3`. Moving 1 forces 2, which forces 3. Moving 3 forces nothing. So the answer is lever 3 alone. If the rule `3 3` is added, lever 3 is locked and every chain ends at it, so the answer is 0.

**Why this example?** It shows that the answer sits at the far end of the arrows, and that a locked end spoils everything before it.

### Brute force

Try all sets of levers by growing size. With 50000 levers this is hopeless. Following the arrows from every lever separately is also quadratic.

### Optimal

Arrow `a → b` when a rule's only true side is on lever `a` and its other side on lever `b`. The moved set must be closed under arrows. A closed set contains a strongly connected group with no arrow going out, and that group alone is closed. If the big set has no forbidden pair, neither has the group. So the answer is the smallest such sink group without a forbidden pair; ties go to the smallest lever.

## Writing The Solution

Read the input, call `smallestChange`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:move-the-fewest-stage-levers-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: choosing the smallest strongly connected group without checking that no arrow leaves it, or ignoring the rules with two true sides.

**From one solution, the cheapest other solution is a smallest usable sink group.**

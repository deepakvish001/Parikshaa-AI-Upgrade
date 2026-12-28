## Problem

**Repair the program that finds the chance of at least `least` bowlers in a random squad of `k` players.**

```text
Input     Output
3         0.700000000
5 2 2 1   0.500000000
6 3 1 1   0.000000000
6 4 6 5
```

From 5 players there are 10 pairs. The 3 players who do not bowl make 3 pairs without a bowler, so the chance is 7/10. The broken program says 0.64.

## Understand The Problem

- All groups of `k` players are equally likely, and nobody is drawn twice.
- "At least" means that all larger numbers of bowlers count too.
- `least` may be more than the camp has: then the chance is 0.

> **Note:** The starter is nearly right when the squad is a very small part of the camp, which is why such a fault can stay hidden for long.

## Coming Up With The Solution

### Example 1: a camp of 6

Take 6 players, 2 bowlers, a squad of 3 and at least 1 bowler. There are 20 squads. With 1 bowler: 2 · 6 = 12. With 2 bowlers: 1 · 4 = 4. The chance is 16/20 = 0.8.

**Why this example?** It is small enough to list all squads on paper and check.

### Brute force

Draw name after name and carry the exact chance of every count so far. It is right, but the fractions become very long in a big camp.

### Optimal

The starter keeps the share of bowlers the same for every draw, as if each name went back into the bag. Count groups instead: ways to pick the bowlers times ways to pick the others, over all groups. Use log factorials so that nothing overflows, and add only the possible counts.

## Writing The Solution

Read the input, call `enough_bowlers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Leaving out the lower limit. If only 2 players do not bowl, a squad of 6 cannot have 3 of them.

**Ask first whether a drawn thing goes back; the formula depends on it.**

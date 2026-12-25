## Problem

**Choose a connected team from the headquarters that holds a border post, with the most cases per officer.**

```text
Input   Output
3       10 3
1 2
9 0 1
1 1 1
```

The posts form one line, so reaching the border needs all three: 10 cases over 3 officers.

## Understand The Problem

- The team is closed upwards: a chosen post brings its boss.
- A border post has no one under it.
- The answer is a reduced fraction.

> **Note:** The rule can force poor posts into the team, so the usual "take only what helps" is not enough.

## Coming Up With The Solution

### Example 1: two ways down

Root value +5 has two leaf children with values -1 and -4 at some rate. No child helps, but one must be taken. Forcing costs 1 or 4, so the best sum is 4.

**Why this example?** It shows that the rule costs the smallest penalty among the children.

### Brute force

Try every set of posts. Sets grow as 2 to the power n.

### Optimal

A value `p/q` is reachable when some team has `sum(a*q - b*p) >= 0`. Start at 0, find the best team, take its value and repeat. For one test go from post `n` down to 1, since bosses have smaller numbers. Let `g` be the best sum of a team rooted at the post: its value plus every child with positive `g`. Let `h` be the best sum that holds a border post. For a leaf `h = g`. Otherwise one child must use its `h`; that costs `max(0, g_c) - h_c`, and we pay the smallest such cost: `h = g - min cost`.

## Writing The Solution

Read the input, call `bestTeam`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:task-team-must-reach-a-border-run]]

The time complexity is O(n · I), I is the few rounds of the method and the extra space is O(n).

Common mistake: forcing the child with the largest `h` instead of the smallest cost.

**A "must include" rule is one extra DP number: the cheapest forced child.**

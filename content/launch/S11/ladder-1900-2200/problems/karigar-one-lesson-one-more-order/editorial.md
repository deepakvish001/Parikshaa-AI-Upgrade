## Problem

**Count the missing karigar and order pairs that would raise the number of finished orders.**

```text
Input   Output
4 4 5   2
1 1
2 1
3 2
3 3
4 3
```

The best plan does three orders. Karigar 1 or 2 is left out, and either one can be the idle one. Order 4 is the only one that can be left open. So the useful lessons are 2 times 1, which is 2.

## Understand The Problem

- Today's best plan is a maximum matching.
- A lesson adds one new edge.
- One new edge can raise the matching by at most 1.

> **Note:** Many different best plans exist. The idle karigar is not fixed, and that is the trap.

## Coming Up With The Solution

### Example 1: shifting work back

Take karigar 1 with order 1, karigar 2 with orders 1 and 2, and a third karigar with no skill, plus order 3 with no karigar. The plan gives 1 to 1 and 2 to 2. Karigar 3 is idle, and no chain frees karigar 1 or 2. Order 3 is open, and no chain frees order 1 or 2. So only one lesson helps: karigar 3 learns order 3.

**Why this example?** It shows that not every busy karigar can be freed.

### Brute force

Try each missing pair and compute the matching again. With up to four million pairs this is far too slow.

### Optimal

Find one maximum matching. A new edge between karigar `a` and order `b` helps only if there is an augmenting path through it: a chain from an idle karigar to `a`, the new edge, and a chain from `b` to an open order. So `a` must be reachable from an idle karigar by alternating steps, and `b` from an open order. Walk both searches and multiply the sizes. A pair in these two sets is never an existing skill, because then the matching would not be maximum.

## Writing The Solution

Read the input, call `countLessons`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:karigar-one-lesson-one-more-or-run]]

The time complexity is O(min(p, q) · (p + q + m)) and the extra space is O(p + q + m).

Common mistake: counting only the currently idle karigars and open orders, which depends on the particular plan.

**A new edge helps exactly when both its ends can be left unmatched.**

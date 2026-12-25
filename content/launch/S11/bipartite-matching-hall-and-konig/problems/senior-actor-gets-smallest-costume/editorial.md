## Problem

**Dress the most actors and, among those ways, give seniors the smallest costume numbers in order.**

```text
Input   Output
4 3 7   3
1 1     1 3 2 0
1 2
2 1
2 3
3 2
4 2
4 3
```

With 3 costumes at most 3 actors are dressed. Actor 1 takes costume 1, which forces actor 2 to 3 and leaves 2 for actor 3.

## Understand The Problem

- The count comes first, seniority only after it.
- A senior may push a junior out of the dressed group if another junior takes his place.
- `0` means no costume and counts as the worst choice.

> **Note:** The usual augmenting code does not give this order, because a later actor moves earlier ones to other costumes.

## Coming Up With The Solution

### Example 1: a swap through a third actor

Actor 1 holds costume 2 but also fits 1. Actor 2 holds 1 and fits nothing else. Actor 3 is undressed and fits 2. Give 1 to actor 1: actor 2 drops out, and actor 3 takes the freed costume 2. The count stays 2.

**Why this example?** It shows that the owner does not need to move; someone else can fill the count.

### Brute force

Trying every way is exponential. Even testing each actor and costume with a fresh matching costs billions of steps.

### Optimal

Find one maximum matching. For actor `i`, with costume `old`, search backwards from the empty costumes and `old` over juniors, to mark who could move and whether an undressed junior can reach. Costume `c` below `old` works if it is empty, or an undressed junior reaches, or its owner can move. Take the first such `c`, repair with one augmenting path, and lock it. An actor without a costume may take any unlocked one, since its owner simply drops out.

## Writing The Solution

Read the input, call `castBySeniority`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:senior-actor-gets-smallest-cos-run]]

The time complexity is O(n · (n + m + k)) and the extra space is O(n + m + k).

Common mistake: asking only whether the owner of `c` can move.

**Fix one at a time, and test all choices with a single search.**

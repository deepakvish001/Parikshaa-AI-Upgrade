## Problem

**After each actor, say whether he can be taken and count the costumes that could stay unused.**

```text
Input   Output
4 4     1 4
1 2     1 2
1 2     1 2
3 4     0 2
2 1
```

The first two actors share costumes 1 and 2 and fill them. The third opens a group on 3 and 4 with one free place. The fourth finds his group full.

## Understand The Problem

- `a_i` and `b_i` are the only costumes actor `i` fits.
- Taking an actor never fixes who wears what. Only the set of actors stays.
- Spare means unused in at least one valid way of dressing.

> **Note:** Looking at actors one by one and fixing costumes is wrong, because a later actor may force earlier ones to swap.

## Coming Up With The Solution

### Example 1: a path that closes

Take 3 costumes and actors (1,2), (2,3), (3,1). After the first two the group has 3 costumes and 2 actors: any one of the three can stay unused, so spare is 3. The third actor makes the group full and spare drops to 0.

**Why this example?** It shows that the whole group becomes spare or not spare together.

### Brute force

For every actor run a matching from nothing, and again with each costume removed. With 50000 actors that is far beyond the time limit.

### Optimal

Treat costumes as vertices and actors as edges. Every actor in a group needs his own costume from that group, so a group with `v` costumes holds at most `v` actors, and up to `v` can always be dressed. A connected group has at least `v - 1` actors. With exactly `v - 1` it is a tree, and any chosen costume can be the root that nobody wears. So union-find keeps size and a full flag, and the spare count is the total size of groups that are not full.

## Writing The Solution

Read the input, call `dressActors`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-hooks-each-spare-costume-run]]

The time complexity is O((n + m) · α(n)) and the extra space is O(n).

Common mistake: sending away an actor just because his two costumes are already in one group.

**With two choices each, count edges against vertices in every component.**

## Problem

**Find the fewest walks from spot 1 to spot n so that every lane is walked between lo and hi times.**

```text
Input     Output
4 5       3
1 2 2 5
1 3 1 4
2 4 0 5
3 4 3 4
2 3 0 2
```

Lane 1 to 2 needs 2 crews and lane 1 to 3 needs 1, so at least 3 leave spot 1. Three crews are enough, so the answer is 3.

## Understand The Problem

- Only the number of crews on each lane matters.
- At every spot except 1 and n, as many crews leave as arrive.
- Lanes go from a smaller spot to a larger one, so no walk can loop.

> **Note:** Because there are no loops, any balanced counts can be split into real walks from 1 to n.

## Coming Up With The Solution

### Example 1: two needs on one route

Take lanes 1-2 needing 5, 2-3 free and 3-4 needing 5. A careless flow might send 5 crews for each need separately. The same 5 crews can walk all three lanes, so 5 is enough.

**Why this example?** It shows that a first working answer can be improved by sending flow back.

### Brute force

Try every count on every lane and check the balance. With 1000 lanes this is impossible.

### Optimal

Let each lane carry its `lo` at once. A spot then has too many crews or too few. Join a source to spots with extra incoming crews and join the others to a sink, give each lane the spare capacity `hi - lo`, and add an edge from n to 1. If the maximum flow fills all the source edges, the limits can be met, and the flow on the n to 1 edge is a number of crews that works. Now delete that edge and find the maximum flow from n to 1 in what is left. Every unit of it cancels one crew without breaking a limit. Subtract it.

## Writing The Solution

Read the input, call `fewestCrews`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fewest-crews-to-film-every-lan-run]]

The time complexity is two maximum flows and the extra space is O(n + m).

Common mistake: stopping after the feasible flow. It meets every limit but may use many extra crews.

**Minimum flow is a feasible flow, then a maximum flow backwards.**

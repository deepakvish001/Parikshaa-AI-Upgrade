## Problem

**For each pair, say which parities a walk without repeated spots from s to t can have.**

```text
Input   Output
6 7 5   2
1 2     0
2 3     0
3 1     2
3 4     0
4 5
5 6
6 3
1 2
3 5
4 6
1 5
2 2
```

The pair 1, 5 has to cross the triangle 1-2-3, where one can go 1 to 3 in one step or in two, so both parities exist.

## Understand The Problem

- The walk may not repeat a spot, so loops off the way do not count.
- `0` means only even, `1` only odd, `2` both.
- A pair with `s = t` answers 0.

> **Note:** An odd loop helps a pair only when its block lies between s and t.

## Coming Up With The Solution

### Example 1: a triangle hanging beside the way

Take a line 1-2-3 and a triangle 3-4-5. From 1 to 2 the answer is 1: going to the triangle would pass 2 and need to return. From 1 to 4 the walk enters the triangle at 3 and can take 3-4 or 3-5-4, so the answer is 2.

**Why this example?** The same stage gives different answers, so one test on the whole graph is wrong.

### Brute force

Try every walk without repeats for every pair. The number of walks is exponential.

### Optimal

A walk from s to t passes exactly the blocks on the block-cut tree path, each from one cut spot to another. In a bipartite block every route between two spots has one parity. In a non-bipartite 2-connected block both parities exist. So mark non-bipartite blocks. In a DFS tree a walkway joining two spots of equal depth parity proves its block is odd. A tree edge to `x` starts a new block when `low[x] >= tin[parent]`. The tree path from s to t uses an edge of every block on the way, so prefix counts of marked edges and an LCA answer each pair. If none, the answer is the parity of `dep[s] + dep[t]`.

## Writing The Solution

Read the input, call `beatKinds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:entry-on-even-or-odd-beat-run]]

The time complexity is O((n + m) + q log n) and the extra space is O(n + m).

Common mistake: splitting only at bridges, which glues two loops that share a spot.

**Parity freedom lives in the odd blocks you must cross.**

## Problem

**Find all cables whose limit, raised by 1 on its own, increases the largest total power at the set.**

```text
Input   Output
4 4     2
1 2 5   2 3
2 4 2
1 3 3
3 4 4
```

Five units arrive. Cable 2 is full while box 2 could get more, and box 4 is the set, so it helps. Cable 3 is full too and box 3 can send more on cable 4. Cables 1 and 4 have spare room.

## Understand The Problem

- A cable works in one direction only.
- Each cable is judged alone: the other limits stay as they are.
- If the set cannot be reached, no single cable helps.

> **Note:** The largest total is a maximum flow from box 1 to box n.

## Coming Up With The Solution

### Example 1: two narrow cables in a row

Take cables 1 to 2 with limit 4 and 2 to 3 with limit 4. Four units pass and both cables are full. Raise the first one: the second still stops everything at 4. Raise the second one: only 4 units reach box 2. So the answer is empty.

**Why this example?** Both cables are full and both lie on a smallest cut, yet neither helps. Being full is not the test.

### Brute force

For every cable, raise it and compute a new maximum flow. With 3000 cables that is 3000 flows, too slow.

### Optimal

One maximum flow is enough. Raising a cable from u to v by 1 helps exactly when the residual graph then has a path from box 1 to box n, and such a path must use the new unit. So u must be reachable from box 1, and box n must be reachable from v. Find the first set with the last search of Dinic, and the second with one search backwards from box n over arcs that still have room. Then test each cable in constant time.

## Writing The Solution

Read the input, call `usefulCables`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cables-worth-upgrading-on-set-run]]

The time complexity is O(max flow + n + m) and the extra space is O(n + m).

Common mistake: listing every full cable, or every cable of the one cut that the flow code happens to give.

**A cable helps only if it joins what the source still reaches to what still reaches the sink.**

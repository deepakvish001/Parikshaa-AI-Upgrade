## Problem

**Count the ropes that share at least one tunnel with the route of the lift.**

```text
Input         Output
7 7           2
1 2 2 1 5 5   0
1 3 5         1
1 3 4         1
3 4 1
3 6 7
2 1
3 1 3
3 3 4
```

The ropes are 3 to 5 and 3 to 4. The lift from 4 to 1 meets both. The lift from 6 to 7 only touches cave 5. After the first rope is gone, one rope is left for the last two lifts.

## Understand The Problem

- A rope counts once, also when it shares many tunnels.
- Meeting inside a cave does not count.
- A rope or a lift with `u = v` uses no tunnel.

> **Note:** Adding up the ropes of all tunnels counts long shared parts many times.

## Coming Up With The Solution

### Example 1: a shared part over two chains

The lift goes 6, 5, 2, 1, where 6, 5 is a side chain and 2, 1 the main one. A rope goes 6, 5, 2, 3. On the side chain the pieces overlap: 1. On the main chain the lift has the tunnel 2-1 and the rope 3-2: no overlap. Both leave the side chain at 5, but the rope goes on to 3 and the lift to 1, so nothing is subtracted. The rope counts 1.

**Why this example?** Leaving a chain together is not enough; the next tunnel must be the same too.

### Brute force

Compare each lift with each rope: 25000 times 25000 pairs, each with up to 60000 tunnels.

### Optimal

Two routes share one unbroken piece. So shared tunnels minus shared joints of two tunnels is exactly 1, or 0 if nothing is shared. On a heavy chain this difference is 1 when the two pieces overlap. Two Fenwick trees count that: pieces that begin up to the end of the lift's piece, minus pieces that end before it. Then subtract the shared joints between chains. A joint below the top is named by its chain head, and the joint at the top by its two caves. Each route has O(log n) pieces.

## Writing The Solution

Read the input, call `ropesMet`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ropes-sharing-a-tunnel-run]]

The time complexity is O(n + q · log² n) and the extra space is O(n + q).

Common mistake: storing the joint at the top for one direction only.

**Count a connected thing as its parts minus its joints.**

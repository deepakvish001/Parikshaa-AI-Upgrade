## Problem

**Count circle-free directions of the pairs where only s receives nothing and only t sends nothing.**

```text
Input     Output
4 6 1 4   2
1 2
1 3
1 4
2 3
2 4
3 4
```

All pairs at 1 leave 1, and all pairs at 4 enter 4. The pair 2 and 3 can point either way, and neither choice makes a circle.

## Understand The Problem

- Each pair gets exactly one of two directions.
- Account s is the only one with no incoming payment, and account t the only one with no outgoing payment.
- A graph in two parts has no way, because each part would need its own start.

> **Note:** n is at most 15, but m can be 105, so trying all directions is impossible.

## Coming Up With The Solution

### Example 1: a ring of four

Take the ring 1-2-3-4 with s = 1 and t = 2. The pair 1-2 goes 1 to 2. The other three pairs form a path from 1 to 2 through 4 and 3, which must run from 1 to 2. So there is 1 way.

**Why this example?** It shows that only one account may stop the money.

### Brute force

Try all 2^m directions and check the three facts. With 105 pairs this is hopeless.

### Optimal

Let `ways(S)` count the circle-free directions inside S where only s is a source. Such a direction has sinks, and they are never joined to each other. Pick a non-empty independent set I of accounts other than s, each with a partner in S without I. Add them as sinks to any direction of the rest, and combine the sizes of I with alternating signs: `ways(S) = sum of (-1)^(|I|+1) · ways(S without I)`. For the answer, force t and an extra independent set K to be sinks and count `ways` of the rest. Adding this with sign `(-1)^|K|` removes every case with another sink.

## Writing The Solution

Read the input, call `countWays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:money-flows-with-one-source-run]]

The time complexity is O(3^n) and the extra space is O(2^n).

Common mistake: forgetting that a peeled account must keep a partner in the rest, or it would receive nothing.

**To ask for exactly these sinks, force at least these and subtract the extras.**

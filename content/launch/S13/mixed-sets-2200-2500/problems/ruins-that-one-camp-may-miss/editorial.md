## Problem

**For each night count the ruins where at most one of the camps cannot help.**

```text
Input           Output
8 2             4
1 2             3
2 3
3 4
4 5
3 6
6 7
7 8
3 1 2 3 1 6 2
3 2 2 5 2 8 3
```

On night 1 at least 2 of the 3 camps help at the ruins 2, 3, 4 and 6. On night 2 they do so at 3, 4 and 6.

## Understand The Problem

- Every camp has its own reach.
- With one camp all ruins are safe.
- The sum of all `k` is small, so the work of a night may depend on `k` but not on `n`.

> **Note:** With a node in the middle of each tunnel all distances double, and every centre we need is a node.

## Coming Up With The Solution

### Example 1: two camps on a line

Take the line 1-2-3-4 with camp 1 of reach 2 and camp 4 of reach 2. Camp 1 helps at 1, 2, 3 and camp 4 at 2, 3, 4. The common part is 2 and 3: everything within half a tunnel of the middle of the tunnel 2-3. Leaving out one camp gives 3 + 3, and the common part was counted twice, so 3 + 3 - 2 = 4 ruins are safe.

**Why this example?** The centre of the common part lies inside a tunnel.

### Brute force

Search from every camp. 30000 camps with a wide reach touch about 900 million ruins.

### Optimal

Take two camps at distance `d` with reaches `r` and `s`. If `d > r + s`, nothing is common. If one neighbourhood lies inside the other, the smaller one is the answer. Otherwise the common part is everything within `(r + s - d) / 2` of the point that is `(d + r - s) / 2` away from the first camp. So any group of camps becomes one centre and one reach. Build these from the left and from the right, and join them around each left-out camp. A ruin with all `k` camps appears `k` times, so subtract `k - 1` times the common part of all. A centroid decomposition counts the ruins within any distance of any node in O(log n).

## Writing The Solution

Read the input, call `safeRuins`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ruins-that-one-camp-may-miss-run]]

The time complexity is O((n + sum of k) log n) and the extra space is O(n log n).

Common mistake: rounding the centre to a ruin, or keeping one common ruin when two neighbourhoods do not meet.

**When a shape stays the same under intersection, prefixes and suffixes let you leave out any one.**

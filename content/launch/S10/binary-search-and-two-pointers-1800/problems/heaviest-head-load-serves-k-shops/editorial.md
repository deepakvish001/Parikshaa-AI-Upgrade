## Problem

**Find the heaviest load that lets the porter serve `k` shops and walk at most `T` minutes.**

```text
Input        Output
4 4 2 2 18   6
3 4
1 2 2 10
2 3 2 10
1 3 1 3
1 4 5 6
```

With weight 6 the shops at stalls 3 and 4 cost 4 + 1 and 5 + 5 minutes, 15 in all. Weight 10 cannot reach stall 4, so the answer is 6.

## Understand The Problem

- Each shop is a separate round trip from stall 1.
- The weight limits only the way out. The way back may use every lane.
- A lighter load keeps every lane of a heavier one.

> **Note:** Since each trip is separate, the k shops with the smallest round trip are the right ones.

## Coming Up With The Solution

### Example 1: a weak short cut

Lanes 1-2 take 5 minutes and bear 8. Lane 1-3 takes 1 and bears 2, and lane 3-2 takes 1 and bears 2. With weight 8 the way out is 5 and the way back is 2, so the trip is 7, not 10.

**Why this example?** It shows that the two ways of one trip differ.

### Brute force

Try every strength and compute distances by relaxing all lanes many times. With 30000 lanes this is far too slow.

### Optimal

The set of allowed lanes only shrinks as `x` grows, so distances only grow: binary search over the lane strengths. The distances back never change, so compute them once on all lanes. For one `x`, run Dijkstra on lanes with `cap ≥ x`, add the two distances for every reachable shop, sort, and compare the sum of the first `k` with `T`.

## Writing The Solution

Read the input, call `largestLoad`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:heaviest-head-load-serves-k-sh-run]]

The time complexity is O((n + m) log n log m) and the extra space is O(n + m).

Common mistake: doubling the loaded distance, or keeping the sum of times in 32 bits.

**Compute what does not change once, and search only over what does.**

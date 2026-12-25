## Problem

**Add up, over every set of requests, the most requests of that set that can be served.**

```text
Input   Output
3       9
1 3
2 5
4 6
```

The three requests give 8 lists. Only `{1,3}` and the full list serve two requests, and the total is 9.

## Understand The Problem

- Touching requests clash, because both ends are used.
- For one list, taking requests by finishing minute and accepting whatever fits is optimal.
- The yield is the number of acceptances, so we can count acceptances request by request.

> **Note:** Lists are never built. We only count how many of them reach each greedy state.

## Coming Up With The Solution

### Example 1: two short requests under a long one

Take `[1,2]`, `[3,4]` and `[1,9]`. The first is accepted whenever present, in 4 lists. The second is always accepted when present, 4 lists. The third needs both others absent, 1 list. The sum is 9.

**Why this example?** The three requests show three different conditions for being accepted.

### Brute force

Build each of the `2^n` lists and solve it. Beyond about 20 requests that is hopeless.

### Optimal

Sort by finishing minute. The greedy only remembers the end of its last accepted request. Keep `f[e]`, the number of choices of earlier requests that leave it at end `e`. For a new request `[l, r]`, let `S` be the sum of `f[e]` over `e < l`. In `S` choices it is accepted, so add `S · 2^(later requests)` to the answer. Then states `e < l` stay once (request absent), a copy of `S` moves to `r`, and states `e ≥ l` double. Divide out the doubling as a global factor: it becomes halving a prefix and adding at one point, which a lazy segment tree does in O(log n).

## Writing The Solution

Read the input, call `totalOverLists`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:every-request-list-most-slots-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: forgetting that requests after the current one can be present or absent freely.

**To sum a greedy's answer over all subsets, count the subsets per greedy state.**

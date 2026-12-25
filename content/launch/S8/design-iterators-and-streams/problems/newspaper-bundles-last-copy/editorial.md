## Problem

**Hand out copies from the front of the bundles and tell the edition of the last copy of each request.**

```text
Input     Output
3 4       7
3 7       5
2 5       8
4 8       -1
2 3 1 5
```

The requests are 2, 3, 1 and 5. They end in bundles 1, 2 and 3, and the last one needs 5 when only 3 are left.

## Understand The Problem

- Copies come only from the front.
- The answer is the edition of the last copy of that request.
- A request that is too big empties everything.

> **Note:** Counts reach 10^9, so copies cannot be listed one by one.

## Coming Up With The Solution

### Example 1: a request that ends at a bundle's end

Bundles are 3 copies of edition 1 and 2 copies of edition 2. A request of 3 uses the whole first bundle, and its last copy is edition 1. A request of 1 then moves to edition 2.

**Why this example?** Ending exactly at an edge is where `<` and `<=` give different answers.

### Brute force

For each request, walk from the first bundle adding counts. With 30000 bundles and requests this is hundreds of millions of steps.

### Optimal

A finished bundle is never needed again. Keep the front index and its remaining copies. While it has fewer than wanted, subtract and move on. Then subtract the rest from the front bundle. All moves together are at most n.

## Writing The Solution

Make one `NewsBundles`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:newspaper-bundles-last-copy-run]]

The time complexity is O(n + q) in all and the extra space is O(n).

Common mistake: using `<=` in the skip test, so a bundle that just fits is jumped over.

**In run data, jump whole runs and remember where you stopped.**

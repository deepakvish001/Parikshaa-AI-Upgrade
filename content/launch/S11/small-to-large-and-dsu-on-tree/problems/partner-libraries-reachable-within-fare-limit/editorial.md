## Problem

**For each fare limit, count the partner pairs that are connected by links within the limit.**

```text
Input     Output
4 3 2     3 1
1 1 2 2
1 2 2 3
1 2 5
2 3 4
3 4 9
9 4
```

At limit 9 the pairs (1,2), (2,3) and (3,4) are partners and connected. At limit 4 only libraries 2 and 3 are connected.

## Understand The Problem

- A link is usable for limit `t` when `w ≤ t`.
- Partners share the subject, the language, or both, and are counted once.
- The answers follow the order of the limits in the input.

> **Note:** A larger limit keeps every link of a smaller one. So the groups only grow.

## Coming Up With The Solution

### Example 1: three libraries in a row

Take libraries with (subject, language) = (5,1), (5,2), (7,2), and links 1-2 of fare 3 and 2-3 of fare 8. At limit 3 the pair (1,2) shares the subject, so the count is 1. At limit 8 library 3 meets {1,2}: it shares language 2 with library 2 only, so the count becomes 2.

**Why this example?** One pair is found by the subject and the other by the language, so both counters matter.

### Brute force

For every limit, search the network again and test every pair in each group. With 20000 libraries and 20000 limits this is far beyond the time limit.

### Optimal

Answer limits in increasing order and add links by fare with a union-find. When two groups join, only cross pairs are new. For every library of the smaller group, add the larger group's count of its subject plus its count of its language minus its count of both. Then move the smaller group into those counters. A library moves only when its group at least doubles, so all moves total about `n log n`.

## Writing The Solution

Read the input, call `partnerPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:partner-libraries-reachable-wi-run]]

The time complexity is O((m log m) + (q log q) + n log n) and the extra space is O(n log n + m + q).

Common mistake: adding the subject matches and the language matches without removing the libraries that match in both.

**Add links in order, count only the new pairs, and always walk the smaller side.**

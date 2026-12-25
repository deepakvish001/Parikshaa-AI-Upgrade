## Problem

**Find the heaviest route under both limits, count such routes, and count the goldsmiths present in all of them.**

```text
Input     Output
4         12 1 3
5 2 0 3
6 3 1 4
5 4 5 3
7 1 2 5
```

Goldsmith 2 follows goldsmith 1, and goldsmith 4 follows goldsmith 2, for 12. Going through goldsmith 3 instead gives 11, so there is one best route and its three goldsmiths are compulsory.

## Understand The Problem

- A route keeps queue order but may skip people.
- Every hand-over depends on the giver's `r` and the receiver's `d`.
- Since `v` is positive, extending a route always adds weight.

> **Note:** Three conditions meet: earlier in the queue, skill inside a range, and reach far enough.

## Coming Up With The Solution

### Example 1: why one record per skill is not enough

Take skills 4, 4, 8 with the first two goldsmiths worth 9 and 2, reaches 0 and 5. For the third goldsmith the richer first one cannot hand over, but the poorer second one can, so the route gets 2 plus the third one's own work.

**Why this example?** It shows that for one skill many earlier records stay useful, since their reaches differ.

### Brute force

Compare each goldsmith with every earlier one. This is about 800 million pairs.

### Optimal

Let each goldsmith hold the best total ending at him and the number of ways. He needs earlier i with skill from `s - d` to `s` and `s_i + r_i ≥ s`. Build a segment tree over the skills. In each node list the reaches of its goldsmiths in sorted order, and put a Fenwick tree over that list which returns the largest total and summed count among reaches at least `s`. Ask the nodes that cover the skill range, then store the new value on the path of his skill. Because goldsmiths are processed in queue order, only earlier ones are inside. A divide and conquer on the queue with a sweep over skills also works. For the compulsory goldsmiths, run the same DP on the mirrored queue to get the best total starting at each one. A goldsmith is on a best route if both totals minus his own `v` give the answer, and he covers a range of grams. The ranges of one route fill the whole total without gaps, so he is compulsory exactly when no other range overlaps his.

## Writing The Solution

Read the input, call `bestCrown`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crown-passed-down-the-goldsmit-run]]

The time complexity is O(n log² n) and the extra space is O(n log n).

Common mistake: calling a goldsmith compulsory because no one else ends at the same total, although a bigger range can overlap his.

**One condition is paid by the processing order, one by the outer tree, one by the inner tree.**

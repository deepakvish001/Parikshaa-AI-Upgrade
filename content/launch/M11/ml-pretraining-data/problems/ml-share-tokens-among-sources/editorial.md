## Problem

**Share a fixed token budget among sources in proportion to tempered sizes, where no source may give more than E times its size.**

```text
Input       Output
1           20.000000000 61.297636785 118.702363215
3 200 2 2
10 40 150
```

Source 0 can give only 20 tokens, so the 180 left are shared by sources 1 and 2 in the ratio of their wanted shares, 61.30 and 118.70.

## Understand The Problem

- A temperature above 1 lifts small sources, below 1 favours big ones.
- Sources below their limit keep the ratio of their wanted shares.
- Ties in the order change nothing: sources with the same number fill up together.

> **Note:** Real mixes repeat small, valuable sources a few times; past four or so repeats the gain fades, which is why the limit exists.

## Coming Up With The Solution

### Example 1: two sources

T = 10 and 90, E = 1, tau = 2, B = 60. Square roots 3.16 and 9.49 give shares 0.25 and 0.75, so the wish is 15 and 45. Source 0 can give only 10, so the other 5 go to source 1: 10 and 50.

**Why this example?** It shows how a small source that a temperature lifts hits its limit first.

### Brute force

Share, mark the new full sources, share again. Each round costs m steps, and one full source can push the next one over, so the number of rounds depends on the sizes. This is right and usually quick.

### Optimal

A source is full exactly when the level reaches $c_i / q_i$, so the full sources are the first ones when sorted by that number. With the first `k` full, the level is $(B - \sum_{\text{first }k} c) / \sum_{\text{rest}} q$, from one prefix sum and one suffix sum. The first `k` whose level is not above the `k`-th number in the order is the answer; then every $x_i$ is $\min(c_i, \lambda q_i)$.

## Writing The Solution

Read the input, call `share_budget`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m log m) and the extra space is O(m).

Common mistake: Sharing the cut tokens only once. The extra tokens can push another source over, and that has to be cut too.

**Raise one level for all, let the full ones stop, and find the level with a sorted prefix.**

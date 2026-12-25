## Problem

**Add the cheapest new ropes so that one closed round uses every rope exactly once.**

```text
Input         Output
5 2           18
1 3 4 10 12
1 2
4 5
```

Posts 1, 2, 4 and 5 are odd. The gaps after posts 1 and 4 get one rope each. The two groups are then joined by going from post 2 to post 4 and back.

## Understand The Problem

- A closed round needs every post even and all ropes in one connected group.
- A long rope costs the same as short ropes over the gaps below it.
- Posts without ropes are free to ignore, or to pass through.

> **Note:** So it is enough to decide how many new ropes cover each gap.

## Coming Up With The Solution

### Example 1: two groups that interleave

Positions 1, 2, 3, 4 with a double rope from 1 to 3 and one from 2 to 4. All posts are even, so no gap is forced. Neighbouring used posts are 1 and 2, in different groups: a double rope of length 1 joins them, cost 2.

**Why this example?** It shows that the groups need not lie side by side, and that the best link can be anywhere they are neighbours.

### Brute force

Try all sets of new ropes, or search over parities and groups; both grow exponentially with the number of posts.

### Optimal

Split each new rope into ropes over single gaps: cost and parity stay the same. Cutting a gap, the parity of ropes crossing it equals the number of odd posts on its left, so an odd gap needs one rope, and one is enough for parity. Extra ropes must come in pairs. They only serve to join groups, so build a spanning tree: the candidate links are neighbouring used posts, each costing twice the distance, taken shortest first.

## Writing The Solution

Read the input, call `cheapestRopes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cheapest-ropes-for-one-closed-run]]

The time complexity is O((n + m) log n) and the extra space is O(n + m).

Common mistake: joining posts that have no rope, or linking only posts with consecutive numbers.

**Parity decides the single ropes; a spanning tree decides the double ones.**

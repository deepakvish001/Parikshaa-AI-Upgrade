## Problem

**Order one session per department so that the sum of the open times of all complaints is smallest.**

```text
Input   Output
3 3     11
2 5 1
2 1 3
2 3 1
1 2
```

In the first sample two complaints need departments 1 and 3, so these two run side by side. Department 2 is shared with nobody and costs 5 wherever it is placed outside them.

## Understand The Problem

- Every complaint needs a set of departments.
- A complaint stays open from its first session to its last one, gaps included.
- Each department runs once, so the only choice is the order.

> **Note:** The total can reach about `4·10^11`, so use 64 bits.

## Coming Up With The Solution

### Example 1: two complaints that share a department

Take session times 1, 2, 3 and complaints `1 2` and `2 3`. In order 1, 2, 3 the first is open 3 minutes and the second 5: 8 in all. In order 2, 1, 3 the first is open 3 and the second 6: 9. So department 2 belongs in the middle.

**Why this example?** A shared department between the other two keeps both complaints short.

### Brute force

Try all orders. With 18 departments there are about `6·10^15` of them.

### Optimal

Count the answer session by session: each session adds its length times the number of complaints open while it runs. Let `S` be the departments already done and `x` the one running. A complaint is not open if it lies fully inside `S`, or fully outside `S` and `x`. These two groups never overlap. Let `inside[T]` be the number of complaints whose departments all lie in `T`, built by a sum over subsets. Then open = `m - inside[S] - inside[all - S - x]`, and a DP over `S` picks the best next `x`.

## Writing The Solution

Read the input, call `minOpenMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:departments-and-open-complaint-run]]

The time complexity is O(m + k · 2^k) and the extra space is O(2^k).

Common mistake: ordering by session length or choosing the cheapest next session. Both ignore which complaints become open for a long time.

**For total spans, add up what is open during each step; it often depends only on the set done so far.**

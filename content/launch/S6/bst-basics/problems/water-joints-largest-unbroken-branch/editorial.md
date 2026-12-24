## Problem

**Find the largest branch that keeps the order rule and misses no number.**

```text
Input    Output
7        3 2
10 2 3
5 4 5
12 6 7
4 0 0
6 0 0
11 0 0
14 0 0
```

The branch at node 2 holds 4, 5, 6 in order. The other larger branches have gaps.

## Understand The Problem

- A branch always includes everything below its top.
- Order must hold at every joint inside, not only at the top.
- A single joint is tidy.

> **Note:** A branch with a gap can still sit inside a larger tidy one, because the parent may fill the gap.

## Coming Up With The Solution

### Example 1: the parent fills a hole

7 with 6 on the left and 8 on the right. Each leaf is tidy. At 7: the left maximum 6 is smaller, the right minimum 8 is larger, size 3, and 8 - 6 + 1 is 3. So all three are tidy.

**Why this example?** The two sides alone are not consecutive, yet the whole branch is.

### Brute force

List every branch from left to right and test it. One long line costs about 450 million steps.

### Optimal

List the joints from the top, then walk that list backwards so children come first. Each joint joins the summaries of its sides: order flag, size, smallest and largest. It is tidy when the flag is true and largest - smallest + 1 equals the size.

## Writing The Solution

Read the input, call `tidyBranch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:water-joints-largest-unbroken-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: rejecting a parent only because a child branch had a gap.

**Send a summary upwards instead of looking down again and again.**

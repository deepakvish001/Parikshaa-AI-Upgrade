## Problem

**Choose the heights so that earthwork plus pumps and drop walls cost the least.**

```text
Input   Output
3       8
1 9 2
1 9
9 1
```

The middle reach is high. Digging it down to 2 costs 7, and then only 1 cm has to be pumped at the first joint, so the total is 8. Keeping the bed as it is costs 15.

## Understand The Problem

- A rise of one cm at joint i costs `u_i`, a fall costs `d_i`.
- A price of 0 means that joint is free in that direction.
- Heights may be any whole number.

> **Note:** Unlike a rule that forbids falls, here every shape is allowed, at a price.

## Coming Up With The Solution

### Example 1: a step up with a cheap pump

Take heights 0 and 10 with u = 0 and d = 9. The step goes up, and lifting is free, so nothing is dug and nothing is paid: 0. If instead u were 3, digging 1 cm of either reach costs 1 and saves 3, so the reaches meet and the cost is 10.

**Why this example?** The price of a joint decides how much height difference it is worth keeping.

### Brute force

For each reach and each height, try every previous height. That is n times V squared, impossible with V near 10^6.

### Optimal

Let F(x) be the cheapest cost when the current reach has height x. It is convex, with whole-number slopes, and each breakpoint raises the slope by one. Adding |x - a| puts one point on the falling side and one on the rising side; if the two ends cross, swap them and pay the gap. Going to the next reach takes, for every x, the cheapest earlier y plus u(x - y) or d(y - x). This stops F from climbing faster than u or falling faster than d. So only d points may remain on the falling side and u on the rising side: remove the outermost ones. Both ends are needed, so use a multiset or two heaps with lazy removal.

## Writing The Solution

Read the input, call `canalCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:reach-levels-pumps-and-falls-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: removing the points next to the minimum, or mixing up which price limits which side.

**A linear price for changing the value clips the slopes of the cost.**

## Problem

**Share the bags among k children so that the biggest share is as small as possible.**

```text
Input   Output
3 2     8
8 3 5
```

The bags hold 8, 3 and 5. One child takes the 8 and the other takes 3 + 5 = 8. Both have 8, and nothing smaller is possible since 16 sweets split in two need 8 each.

## Understand The Problem

- `bags[i]` is the number of sweets in bag `i`, and a bag is never opened.
- `k` is the number of children; a child may get nothing.
- Print only the biggest share, not who got what.

> **Note:** With at most 12 bags there are only 4096 sets of bags. This small limit is the sign to use masks.

## Coming Up With The Solution

### Example 1: the greedy split that goes wrong

Take bags 3, 3, 2, 2, 2 and two children. Giving the biggest bag to the child with less gives 3, 3, then 2, 2, then 2: the shares are 7 and 5. But 3 + 3 and 2 + 2 + 2 give 6 and 6.

**Why this example?** It shows that a natural greedy rule is not exact, so every split must be looked at.

### Brute force

For each bag, try each of the k children. That is k^n ways, about 9 · 10^12 for 12 bags and 12 children, far too slow.

### Optimal

Compute the sum of every mask of bags. With one child, the biggest share of a mask is its sum. To add a child, let it take any submask `s` of the mask; the earlier children share the rest, so the share is max of `sum[s]` and the old answer of `mask ^ s`. Keep the smallest. Walk the submasks with `s = (s - 1) & mask`. Over all masks this is 3^n steps for each child.

## Writing The Solution

Read the input, call `fairShare`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-mess-sweet-bags-fair-s-run]]

The time complexity is O(k · 3^n) and the extra space is O(2^n).

Common mistake: trusting the greedy rule that gives the biggest bag to the poorest child, or printing the average rounded up.

**For small sets split among groups, take one group as a submask and solve the rest with dp.**

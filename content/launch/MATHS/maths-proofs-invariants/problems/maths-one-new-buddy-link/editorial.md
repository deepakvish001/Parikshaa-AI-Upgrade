## Problem

**Decide whether all scores can become 0 with no new link, one new link, or not at all.**

```text
Input       Output
5 3         1
3 1 1 4 1
1 2
2 3
4 5
```

Group 1-2-3 has difference 3 + 1 - 1 = 3 and group 4-5 has difference 4 - 1 = 3. One link between them can cancel the two.

## Understand The Problem

- A move changes both rooms of a link by the same `k`.
- Each connected group is handled on its own.
- The new link may join two groups or two rooms of one group.

> **Note:** A group of one room is bad when its score is not 0.

## Coming Up With The Solution

### Example 1: a path of three rooms

Take scores 2, 0, 2 on the path 1-2-3. Rooms 1 and 3 share a colour, so the difference is 4 and the group is bad. A link 1-3 makes a triangle. The total 4 is even, so now it can be cleared: one move of -2 on link 1-3.

**Why this example?** The fix uses a link inside the group, which is easy to miss.

### Brute force

Try every pair of rooms as the new link and check all groups again. That is hundreds of millions of pairs, too slow.

### Optimal

Colour each group with two colours. If it works, black total minus white total never changes and must be 0. If there is an odd cycle, only the parity of the total is fixed and it must be even. Count the bad groups. Three or more: impossible. One or two: check which single link can make a group that satisfies its own rule.

## Writing The Solution

Read the input, call `oneLink`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-one-new-buddy-link-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: forgetting the sign rule. Two single rooms must have the same score, but larger groups only need differences of equal size.

**Find the invariant of each piece, then ask what one extra edge does to it.**

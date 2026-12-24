## Problem

**Keep as many of the first rules as possible without a contradiction, and print the smallest order for them.**

```text
Input   Output
4 4     2
3 1     3 1 2 4
1 2
2 3
4 1
```

Rules 1 to 3 make spot 3 come before 1, 1 before 2 and 2 before 3, a circle. So k is 2. Rule 4 is thrown away too, although it does no harm.

## Understand The Problem

- Only a beginning of the list may be kept, not any subset.
- A contradiction means a circle among the kept rules.
- The order must be the smallest at each step.

> **Note:** Rules after the first bad one are gone, even if each of them is harmless.

## Coming Up With The Solution

### Example 1: a break in the middle

Take 3 spots with rules `2 1`, `1 3`, `3 2`. The first two rules allow 2 1 3. The third makes a circle, so k is 2.

**Why this example?** It shows that the third rule is the first one that cannot stay, and the order comes from the two rules before it.

### Brute force

Test k = 1, 2, 3 and so on, each with a full pass. With 50000 rules this is billions of steps.

### Optimal

A list with a circle stays broken when more rules are added, so the good values of k are all below the bad ones. Binary search the largest good k, testing each with Kahn's method in O(n + m). Then run Kahn on those k rules with a min-heap.

## Writing The Solution

Read the input, call `longestPrefix`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-rule-list-that-works-run]]

The time complexity is O((n + m) log m + n log n) and the extra space is O(n + m).

Common mistake: printing the number of the first bad rule instead of the number of rules kept.

**If a yes turns into no only once, binary search for the edge.**

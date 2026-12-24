## Problem

**List the joints so that each one comes after everything below it, left side first.**

```text
Input       Output
5           4 5 2 3 1
1 2 3 4 5
```

4 and 5 have nothing below them. 2 can follow them. Then 3, and at the end 1.

## Understand The Problem

- Each number is a joint, and `-1` means no pipe on that side.
- The first number is the joint near the tank.
- Below a joint means further along its pipes, away from the tank.

> **Note:** The first joint of the line is always the last one to be sealed.

## Coming Up With The Solution

### Example 1: a short line with one split

Take `6 2 5 -1 3`. Under joint 2 there is one joint, 3, so 3 is sealed first and then 2. The right side is joint 5. Last comes 6. The order is 3 2 5 6.

**Why this example?** It shows that a joint with only a right pipe still waits for it.

### Brute force

Again and again pick a joint whose lower joints are all sealed. Searching for one each time costs O(n²), which is wasteful.

### Optimal

The rule says: left side, right side, then the joint itself. This is called postorder. A recursive function does it directly: call it on the left child, call it on the right child, then add the value. When the two calls return, everything below is already in the list. Each joint is added once.

## Writing The Solution

Read the input, call `sealOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:water-pipe-sealing-order-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: adding the joint before the second call. That gives a different traversal and seals a joint too early.

**Postorder means both subtrees come before their node.**

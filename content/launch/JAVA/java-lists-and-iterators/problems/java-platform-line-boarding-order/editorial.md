## Problem

**How can a line be rearranged by taking turns from its two ends?**

```text
Input               Output
6 2 1               10 20 60 30 40 50
10 20 30 40 50 60
```

The front gives 10 and 20, the back gives 60, the front gives 30 and 40, and the last one left is 50.

## Understand The Problem

- The back turn takes the last passenger first.
- A turn may be shorter than `a` or `b` when the line runs out.

> **Note:** `removeFirst` and `removeLast` throw on an empty list.

## Coming Up With The Solution

### Example 1: a small line

Take 1 2 3 4 with `a` 1 and `b` 2. Take 1 from the front. Take 4 and then 3 from the back. The front turn takes 2 and the line is empty. The order is 1 4 3 2.

**Why this example?** it shows the back group in reverse and a short last round.

### Brute force

Keep a left and a right index and copy `line.get(i)`. The answer is right, but a `LinkedList` walks node by node to reach index `i`, so 100000 reads cost billions of steps.

### Optimal

A `LinkedList` is also a deque. Take `removeFirst()` up to `a` times and `removeLast()` up to `b` times into a new list, checking `isEmpty()` before each take. When `line` is empty, `addAll` the new list into it. Every passenger moves once.

## Writing The Solution

Read the input, call `rearrange`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: taking all `b` passengers without checking that enough are left.

**Use a linked list from its ends, never by index.**

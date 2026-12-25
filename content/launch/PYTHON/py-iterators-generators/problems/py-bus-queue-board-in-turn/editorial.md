## Problem

**How do you take exactly the next `k` names from an iterator?**

```text
Input                       Output
5 2                         asha ravi
asha ravi meena john sana   meena
2 1                         john sana
```

The first call takes `asha` and `ravi`. The iterator now stands before `meena`, so the second bus gets her. `john` and `sana` are never asked for, and they are printed as waiting.

## Understand The Problem

- All buses share one iterator, so a name taken once never comes again.
- The names left at the end show whether a bus took too many.

> **Note:** an iterator has no index and no length.

## Coming Up With The Solution

### Example 1: two small buses

Let the queue hold `tina`, `uday`, `vani`. `iter` puts a marker before `tina`. A bus with one seat calls `next` once: it gets `tina` and the marker moves. A bus with one seat calls `next` again and gets `uday`. Only `vani` is left in the iterator.

**Why this example?** the second bus did not have to be told where to start.

### Brute force

Keep the queue as a list and a counter of how many have boarded, then slice. It is right, but here you only receive an iterator, and copying it into a list takes everybody out of it.

### Optimal

`next(queue)` returns one item and moves the iterator forward by one. So make exactly `k` calls, for example in a list comprehension over `range(k)`. With `k = 0` there are no calls and the list is empty. The statement promises that enough people are waiting, so `next` never runs out here.

## Writing The Solution

Read the input, call `board`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(k).

Common mistake: looping `for name in queue` and using `break` when the list is full. The loop has already taken the next name before your check, and that person is lost.

**`next` takes one item, no more and no less.**

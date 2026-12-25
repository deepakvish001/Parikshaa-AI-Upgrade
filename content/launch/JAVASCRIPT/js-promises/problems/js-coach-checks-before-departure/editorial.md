## Problem

**How do you build one promise that waits for every entry, keeps their order and fails fast?**

```text
Input    Output
3 3      ok 2
p        4 7 9
v 7
p
3 ok 9
1 ok 4
1 no 5
```

Entry 2 is a number, so only two promises are awaited. The third position finishes first with 9, then the first with 4, and nothing is missing after event 2.

## Understand The Problem

- A plain number must behave like a promise that has already fulfilled.
- The moment of settling is part of the answer, not only the values.
- A promise settles once, so later events cannot change anything.

> **Note:** an empty list has no handler to run, so it needs its own line.

## Coming Up With The Solution

### Example 1: a late failure

Take three pending coaches. Coach 2 reports fine: its value goes into box 2 and two are missing. Then coach 3 reports a fault. The outer promise rejects at once with position 2 (counting from 0), although coach 1 has said nothing. A later fine report from coach 1 only fills a box nobody will read.

**Why this example?** it shows that failure does not wait for the others.

### Brute force

Awaiting the entries in order with `await` gives the right array, but a failure in entry 900 is noticed only after the 899 before it have finished, which may be never.

### Optimal

Create the outer promise with `resolve` and `reject`. Loop over the entries once. For each, wrap it with `Promise.resolve` and attach two handlers. The success handler writes `values[at]` and lowers a counter; at zero it resolves. The failure handler rejects with the position and reason. The outer promise ignores every call after the first.

## Writing The Solution

Read the input, call `allOrAt`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: resolving when the last position is filled, or when `values.length` reaches `n`; an array with holes already has that length.

**Count what is missing, and store by index.**

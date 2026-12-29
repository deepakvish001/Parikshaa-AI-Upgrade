## Problem

**Ask for the label at growing distances until the word is final or the patience is used up.**

```text
Input
1
{"first": 2, "top": 5, "patience": 60, "states": [["making", 13], ["ready", 0]]}

Output
{"answer": "ready", "asked": [0, 2, 6, 11, 16]}
```

The answer stays `"making"`, so the waits grow 2, 4 and then stop at 5. The ask at 16 is the first one after second 13.

## Understand The Problem

- The first ask is at second 0, before any wait.
- `top` holds the longest wait, so a ready label is found at most `top` seconds late.
- A changed answer sets the wait back to `first`, and it grows from there again.

> **Note:** Many couriers can also call you when the label is ready. When they offer that, asking is only the second plan.

## Coming Up With The Solution

### Example 1: a label that waits in a queue first

`first` 1, `top` 10, `patience` 9, always `"queued"`. Asks at 0, 1, 3 and 7. The next wait is 8, but only 2 seconds are left, so the last ask is at 9.

**Why this example?** It shows the short last wait: the packer gets an answer at the promised second and not before or after it.

### Brute force

Write the state of every second into a list and walk through all the seconds, staying quiet for the length of the wait. It is right, but it does up to 2000 steps where a few asks are enough, and a real program cannot see the list.

### Optimal

Keep the answer before and the next wait. After each ask return if the word is final or no time is left. If the answer has changed, set the wait to `first`. Sleep for the smaller of the wait and the time left, then double the wait up to `top`.

## Writing The Solution

Read the input, call `wait_for_label`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(asks) per label and the extra space is O(1).

Common mistake: Stopping as soon as the next full wait does not fit. A label that got ready in those last seconds is then reported as not ready, and somebody asks for a second one.

**Grow the wait, hold it at a top, and never miss the ask at the end.**

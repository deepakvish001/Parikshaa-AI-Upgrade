## Problem

**In what order are notes delivered when each delivery schedules more of them?**

```text
Input         Output
3 1 1         script over
0 later bus   tick 1
0 soon bell   bell
1 now late    minute 1
              bus
              late
```

The script only arranges `bus` and `bell`. The microtasks run first: the tick, then `bell`. The clock's timer is older than the one of `bus`, so the minute comes first. Inside the timer of `bus` its `now` child is delivered at once.

## Understand The Problem

- A note is passed on at its parent's delivery, not at the moment the parent was arranged.
- A new microtask joins the end of the queue that is being emptied; a new timer joins the end of the timer line.

> **Note:** all microtasks, also the new ones, run before the next timer.

## Coming Up With The Solution

### Example 1: a timer with a small child

Notes: `tap` is `later`, `rod` is `later`, and `tap` has a `soon` child `nut`. No ticks, no minutes. The timer of `tap` runs: it writes `tap` and queues `nut`. Before the timer of `rod`, the microtask queue is emptied, so `nut` is written. Then `rod`.

**Why this example?** a child can overtake a note that was arranged earlier than it.

### Brute force

Walking the tree at the start and arranging every note by its own kind forgets the parent: a `soon` child of a `later` note would be delivered before its parent.

### Optimal

Put the work of a delivery in one closure: log the text, then call `deliver` for each child. The kind decides only how the closure starts: call it, queue it as a microtask, or give it to a timer of 0 ms. The recursion through `deliver` does the rest, and the two queues keep the order.

## Writing The Solution

Read the input, call `deliver`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: passing the children on before the delivery, or using `process.nextTick` instead of a microtask.

**Schedule the work, and let the work schedule what follows.**

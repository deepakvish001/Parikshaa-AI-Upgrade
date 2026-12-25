## Problem

**How do you make each notice run at the moment its kind asks for?**

```text
Input             Output
4                 cap
bus later tea     bell
school soon pen   pen
bus soon map      map
bus now cap       tea
```

`cap` is a `now` notice, so it is written while the program is still reading. `bell` follows. Then the microtasks run, `pen` before `map`, and only then the timer writes `tea`.

## Understand The Problem

- `bell` marks the end of the running code: everything before it was written at once.
- The office notices are handed in between yours, so the order between senders is decided by the queues, not by you.

> **Note:** a `later` notice handed in first still comes after a `soon` notice handed in last.

## Coming Up With The Solution

### Example 1: a timer set before a microtask

Hand in a `later` notice `fan`, then a `soon` notice `key`, then a `now` notice `lid`. Only `lid` is written during the calls. The script then writes `bell` and ends. JavaScript empties the microtask queue and writes `key`. Only after that does it take the timer and write `fan`.

**Why this example?** it shows that the order of the calls is not the order of the log.

### Brute force

One could collect the words in three lists and print them at the end. That works only if every notice passes through your function. Here the office hands in its own notices, so your lists would miss them and the two senders could not be mixed correctly.

### Optimal

JavaScript already keeps the right queues. A direct call runs now. `queueMicrotask` (or `.then` on a resolved promise) adds to the microtask queue, which is emptied as soon as the running code ends. `setTimeout` with 0 ms adds to the timer queue, which waits for the microtasks. Each queue is first in, first out, so office and bus notices mix in the order handed in.

## Writing The Solution

Read the input, call `post`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: using `process.nextTick` for `soon`; it has its own queue that runs before the microtasks.

**Plain code, then microtasks, then timers.**

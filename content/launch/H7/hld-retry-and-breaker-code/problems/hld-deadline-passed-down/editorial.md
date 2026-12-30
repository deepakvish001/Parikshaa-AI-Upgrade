## Problem

**Let every server do its steps only while the caller can still use the answer, and tell the next server how long that is.**

```text
Input                                Output
6                                    ok 90 order:120 menu:100 wallet:60
5                                    late 50 order:60 menu:40
server menu 900 0 20
server wallet 40 0 30
server order 0 0 10 menu 10 wallet
ask 120 order
ask 60 order
```

Of 120 ms the first work takes 10 and the way to `menu` and back 10 more, so `menu` gets 100. When it is back and the next work is done, 70 are left, and `wallet` gets 60.

## Understand The Problem

- `left` is a length of time, not a moment. It means the same on every clock.
- The planned `need` decides whether a work may begin; the clock tells how long it really took.
- `False` travels up at once. Nobody does work for a lost request.

> **Note:** The program has no way to stop a work in the middle. So the check stands before each step, and once more at the end.

## Coming Up With The Solution

### Example 1: two calls and a slow server

Take `hop` 5 and `left` 100. The first call goes out with 90. It should take 20 ms there and takes 60, so with the way 70 are gone. Now 30 are left, and the second server is given 20. If it needs 25, it refuses at once, and the phone hears "late" after 80 ms.

**Why this example?** A server that is given 90 a second time would work its 25 ms, though the phone has only 30 left for work and way together.

### Brute force

With one true clock for all, each budget is a fixed moment, and the calls can be walked with a stack. That is easy on paper, but real servers have no such common clock.

### Optimal

Read the own clock once at the start. Before each step the rest is `left` minus the time that has passed, and only differences on one clock are used. A work needs `need` of it. A call needs both ways and at least 1 ms for the other side.

## Writing The Solution

Read the input, call `handle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(steps) per server reached and the extra space is O(1) per server reached.

Common mistake: Giving each call the same fixed time. Every server then keeps its own promise, and together they still need two or three times what the user waits. Under load the servers are busy mostly with answers that nobody reads.

**Pass on the time that is left, and stop when it is not enough.**

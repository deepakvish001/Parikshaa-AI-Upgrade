## Problem

**How do you run failing and succeeding jobs on a few threads and report them in submit order?**

```text
Input        Output
1            ok 13
2 3 4 -1 0   error shot 2 is dim
             ok 1
             workers 2 peak 2
```

Two editors render three shots. Shot 2 throws, yet shot 3 is still rendered, and the report lines follow the submit order.

## Understand The Problem

- The position of a report is fixed by submit order, not by finishing time.
- An exception on a worker must not escape the thread.
- Exactly `w` threads exist in a round.

> **Note:** a future is a box that holds either a value or an exception.

## Coming Up With The Solution

### Example 1: the second shot finishes first

Take two editors and the shots 6 and lost. Both tasks are made and their futures stored in a vector, position 0 and position 1. The editors take one task each. The lost shot ends first: its exception is stored in future 1. Then the first shot ends and 19 is stored in future 0. The caller asks future 0 first, gets 19, then asks future 1 and the stored exception is thrown again, right there in a `try` block.

**Why this example?** finishing order was reversed and the report order was not.

### Brute force

Run the shots one by one in the caller, each inside `try`. The text is right and the cost is O(m), but there is no pool. Letting workers push lines into a shared list is the next idea, and it records finishing order.

### Optimal

Wrap every shot in a `packaged_task<long long()>`, take `get_future()` before moving the task into a queue, and start `w` threads that pop and call tasks until the queue is empty. Calling a task never throws the shot's exception: it is stored. Then walk the futures in order, `get()` each in its own `try`, and catch `const exception&`, which covers every type used. Join the threads.

## Writing The Solution

Read the input, call `runShots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r * m) and the extra space is O(m + w).

Common mistake: one `try` around the whole collecting loop, so the first failure hides all later reports.

**Order the futures, not the work.**

## Problem

**Write one check from the promise alone, and make every queue pass it.**

```text
Input                    Output
7                        in
new bounded 2            in
offer bill               2
offer map                bill
size                     order
take                     ok
check stack 5 bill map
check plain 5 bill map
```

Two jobs fit into a limit of 2. The stack gives `map` before `bill`, so step 2 says `order`. The plain queue passes all three steps.

## Understand The Problem

- `offer` has two honest answers, and the check must accept both.
- What the check may demand comes from the promise, never from the kind of queue.
- The three steps look at three promises: counted, in order, really gone.

> **Note:** A test that runs on every child of a type is called a contract test. A new child gets it for free.

## Coming Up With The Solution

### Example 1: the printer of a coaching centre

A bounded queue with limit 2 gets `a`, `b`, `c`. It accepts two and refuses `c`, and its size goes 1, 2, 2. The check takes `a` and `b`, then the empty text, and returns `ok`.

**Why this example?** A refusal happens inside the check, and it is still no fault.

### Brute force

A separate test for each queue. The author of the dropping queue writes "the third job is gone" as the expected result, and the test guards the mistake.

### Optimal

Both queues own a `PlainQueue` and add one rule in `offer`: not full, or not waiting already. If the rule says no, they say false. `QueueCheck` keeps the accepted jobs and compares the queue with that list.

```text
   QueueCheck ------------> «interface» JobQueue
   firstBroken(queue, jobs)  offer, take, size
                              ^    ^    ^    ^
                              |    |    |    |
                   PlainQueue-+    |    |    +-the program's
                     ^   ^         |    |      own queues
                     |   |         |    |
                     |   +-- BoundedQueue |
                     +------------- NoRepeatQueue
                     (each owns a PlainQueue)
```

## Writing The Solution

Make one `QueueCheck`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(j) for a check and the extra space is O(j).

Common mistake: Returning true for a repeated job "because it is already there". The caller now waits for two jobs, and one comes out.

**A child may say no, but its yes must mean the same as in the parent.**

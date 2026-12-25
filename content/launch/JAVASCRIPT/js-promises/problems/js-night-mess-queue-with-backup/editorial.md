## Problem

**How do you serve a queue in order, repair one kind of failure and let every other failure stop the job?**

```text
Input                Output
3                    calls C14 C9 T9 C21 T21
14 ok 40 ok 25       14 counter 40
9 empty 0 ok 30      9 tiffin 30
21 empty 0 empty 0   21 none 0
```

Student 14 succeeds at once. Student 9 needs the backup. Student 21 fails at both with `empty`, which is still a normal result.

## Understand The Problem

- `empty` is an expected failure; `closed` and `fire` are not.
- The calls line shows the order and whether anything was called after a fatal error.

> **Note:** a `catch` that returns has repaired the failure, so it must not return for errors it does not understand.

## Coming Up With The Solution

### Example 1: a fire at the backup

The queue is 2, then 3. The counter rejects 2 with `empty`, so the first `catch` asks the tiffin room. It rejects with `fire`. The second `catch` sees a code that is not `empty` and throws it again. The first promise rejects, the `then` for student 3 is skipped, and the caller receives the same error.

**Why this example?** one rethrow is enough to stop everyone behind, with no flag.

### Brute force

Nest every student's callbacks by hand and pass a flag along. Each step has to test it, and the original error must be carried separately.

### Optimal

Keep one promise for the queue and add each student with `then`, returning that student's promise so the next waits. For one student, call the counter, turn the price into a string, and add a `catch`. It throws unless the code is `empty`, and otherwise returns the tiffin promise with its own `catch` of the same shape. A rejection that leaves a student skips all later steps by itself. The work is linear in the queue.

## Writing The Solution

Read the input, call `serveQueue`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: a `catch` with no test, which silently turns a fire into one more empty plate.

**Catch what you can fix, and throw the rest onward.**

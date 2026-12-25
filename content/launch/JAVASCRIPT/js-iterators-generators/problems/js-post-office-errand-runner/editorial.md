## Problem

**How do you drive a job that pauses for answers, can receive errors and can be told to stop?**

```text
Input                    Output
2                        ask 1
1 10                     ask 1
2 5                      ask 2
2                        receipt 5
0 3 add 1 call 2 add 2   ask 2
2 3 add 1 stop add 1     result 25
```

Job 1 gets 10 for key 1. Job 2 asks for the same key and then stops; its `finally` still asks for key 2 and logs `receipt 5`. The result of job 2 is 10, and job 1 ends with 10 + 10 + 5 = 25.

## Understand The Problem

- A yielded generator is a sub-job; an object is a question or a stop.
- A `finally` block may `yield`, so stopping can take several steps.
- An error that no job catches leaves `run`.

> **Note:** after `return(v)`, when the `finally` is over, the job's result is `v`.

## Coming Up With The Solution

### Example 1: a receipt after a failure

A job with a receipt key asks for a missing key. `lookup` throws, `run` calls `job.throw`. The job has no `catch`, so its `finally` starts and yields a question: `throw` returns `done: false`. `run` answers with `next`; the receipt is logged and only then does the error come out of `next`.

**Why this example?** the error waits until the cleanup is finished.

### Brute force

Keep your own stack of waiting jobs and a flag saying whether to send a value or an error. It works and is linear, but you rebuild by hand what recursion gives for free.

### Optimal

Hold the latest result in one variable and loop while it is not done. For a stop, assign `job.return(v)` to it. Otherwise find the answer inside `try`; an error gives `job.throw(error)`, success gives `job.next(answer)`. A sub-job is answered by calling `run` again. Keeping `next` outside the `try` means errors of the job itself go straight out.

## Writing The Solution

Read the input, call `run`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total steps) and the extra space is O(m).

Common mistake: calling `return` or `throw` and ignoring what it gives back.

**All three ways of resuming a generator hand you the next step.**

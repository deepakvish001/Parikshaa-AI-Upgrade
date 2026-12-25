## Problem

**How do we make sure the machine goes back, whatever the practice does, and still report the right outcome?**

```text
Input                Output
1                    T J4 E G4 D = ok 30
ok 4 ret 30 done 7
```

The job returns 30 at once, `give` runs and returns 7, and the 7 is thrown away because `finally` does not return anything.

## Understand The Problem

- Every line shows the order of the calls, not only the result.
- `D` must come before `=`, so your promise waits for the return.

> **Note:** a failed `take` means there is nothing to give back.

## Coming Up With The Solution

### Example 1: a failing give

Take machine 8. The job resolves with 40, so the outcome so far is a success. Then `give` rejects with 3. The `await` inside `finally` throws 3, and this new error replaces the 40. The line ends with `= bad 3`.

**Why this example?** it is the one case where the job's outcome is not the answer.

### Brute force

Call `give` after the job on the success path and again inside `catch`, then throw the error again. It can be made right, but there are now two copies, and a failing `give` on the success path is easily caught and given back twice.

### Optimal

Await `take` first, outside any `try`, so a failure leaves at once. Then write `try { return await job(number); } finally { await give(number); }`. The `await` in `return` keeps the function inside the `try` until the job is over. `finally` runs on both paths, its value is ignored, and only its own error changes the outcome.

## Writing The Solution

Read the input, call `useMachine`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: writing `return job(number)` without `await`, which lets `finally` run while the job is still going.

**Return with await inside try, and let finally clean up without returning.**

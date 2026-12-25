## Problem

**How do we make a callback machine usable with promises without changing the machine?**

```text
Input              Output
1 2                ok 7
10                 err 5
1 now sum 2 3 4
1 later fail 1 5
```

The machine calls `done(null, 7)`, so the promise fulfils with 7. In the second call the first argument is 5, not `null`, so the promise rejects with 5.

## Understand The Problem

- The counter only supplies `this`; its rate is used by `bill`.
- The order of the lines is the order of the calls, not of the answers.

> **Note:** `0` as an error is an error.

## Coming Up With The Solution

### Example 1: a bill at counter 2

Counter 2 has rate 6. The new function is called with `this` set to that counter and with 3 and 4. It calls the machine with the same `this`, the numbers and a fresh callback. The machine reads `this.rate`, calls `done(null, 42)`, and the promise fulfils with 42.

**Why this example?** a lost `this` would break only this kind of job.

### Brute force

Write `new Promise` around each machine at each place you use it. It works, but the error test and the result rule are repeated and soon differ.

### Optimal

Return a normal function, because an arrow has no `this` of its own. Inside it make `new Promise`, and call `fn.call(this, ...args, callback)`. The callback takes `(error, ...results)`, rejects when the error is neither `null` nor `undefined`, and otherwise resolves with the single result or the whole array. A throw inside the promise's executor rejects it, and only the first settling counts, so both rules come free.

## Writing The Solution

Read the input, call `promisify`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: writing `if (error)`, which lets the error code `0` pass as success.

**A wrapper must keep the call exactly as it was, down to `this`.**

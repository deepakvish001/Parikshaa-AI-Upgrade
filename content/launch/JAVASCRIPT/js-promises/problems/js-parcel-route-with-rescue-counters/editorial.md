## Problem

**How do we send one outcome through a list of counters, some for fine parcels and some for trouble?**

```text
Input        Output
1            ok 107 : 1 2 4
ok 5 4
W add 3
W fail 7
W add 1
R give 100
```

The throw at counter 2 turns the chain into a rejected one. Counter 3 is a work counter, so it is passed over, and counter 4 catches the code and returns a normal number.

## Understand The Problem

- `k` counters are read per parcel, and only those that call a function are listed.
- The final word `ok` or `bad` is the state of the last promise.

> **Note:** the code `0` is a real trouble code.

## Coming Up With The Solution

### Example 1: a rescue in the middle

A parcel starts fine with 2. A work counter `fail 9` throws, so the chain is rejected with 9. A rescue `give 1` returns 10, and the chain is fulfilled again. A last work counter `add 5` now runs and gives 15.

**Why this example?** it shows that a rescue does not end the route.

### Brute force

Keep a value, a code and a flag, and await each function inside `try` and `catch`. It works, but it is easy to test the code instead of the flag, and code `0` is then lost.

### Optimal

A promise already carries one of the two states. Start with `start` and, for every step, attach: `then(ok)` for work, `catch(fail)` for rescue, `then(ok, fail)` for both. A handler that returns a value fulfils the new promise, one that throws rejects it, and one that returns a promise makes the new promise follow it. A missing handler lets the outcome pass unchanged. The last promise is the answer.

## Writing The Solution

Read the input, call `runRoute`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) and the extra space is O(k).

Common mistake: writing a both counter as `then(ok).catch(fail)`, which lets `fail` handle what `ok` threw at the same counter.

**Each link of a chain reacts to the link before it, never to itself.**

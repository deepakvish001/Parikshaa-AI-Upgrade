## Problem

**How do you run shots on a limited number of cameras, with retries, and settle each promise once?**

```text
Input       Output
1 5         go:a:1
add a 2 0   -
add b 1 0   go:b:1
fail 0      done:b:1 go:a:2
ok 0        done:a:2
ok 0
```

With one camera `a` starts and `b` waits. The failure of `a` puts it behind `b` and frees the camera, so `b` starts. When `b` is done, `a` starts its second attempt and then succeeds.

## Understand The Problem

- The limit counts running attempts, not shots.
- A retry is a new attempt of the same shot, so the promise of `add` stays pending.
- A throw and a rejection are the same failure.

> **Note:** `await job()` or `try` around the call is needed, or one throw breaks the runner.

## Coming Up With The Solution

### Example 1: a shaky first take

One camera, shot `m` with two tries, then shot `n`. `m` runs, `n` waits. `m` fails: it has used one try of two, so the line becomes `n`, `m`, and `n` takes the camera. `n` succeeds, its promise resolves, and `m` runs again. It fails a second time, so now the promise of `m` rejects with that second error.

**Why this example?** the order of the line after a failure decides what runs next.

### Brute force

After each command scan all shots ever added to find one that may start. It works for 2000 commands, but it repeats the same search and it is easy to get the order of retries wrong.

### Optimal

Keep `busy`, an array as the line, and a head index. `add` returns a new promise and keeps its `resolve` and `reject` in the shot. `fill` starts from the head while `busy < limit`. On success or failure lower `busy` first, deal with the shot, and call `fill` last.

## Writing The Solution

Make one `JobRunner`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: calling `job()` without `try`, so a shot that throws at once keeps its camera for ever and is never retried.

**Free the place, settle or requeue, then fill.**

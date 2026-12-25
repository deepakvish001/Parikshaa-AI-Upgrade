## Problem

**How do you let the first answer decide and then stop everyone else, once?**

```text
Input    Output
3 2      ok 1 5
p 0      stopped 1 3
p 0
p 0
2 ok 5
1 ok 9
```

Cabin 2 speaks at event 1, so the promise fulfils with 5 and cabins 1 and 3 are stopped in array order.

## Understand The Problem

- A "no" that arrives first beats a "yes" that arrives later.
- Losing jobs still settle later; their handlers still run.
- `stop` is a method, so call it on its runner.

> **Note:** nothing can win an empty race.

## Coming Up With The Solution

### Example 1: a broken stop button

Take three cabins, and the button of cabin 1 throws. Cabin 3 answers first. The flag is set, then cabin 1 is stopped: it throws, the `catch` swallows it, and cabin 2 is stopped. Only then the promise takes the value. When cabin 2 answers later, the flag is already set, so nobody is stopped again.

**Why this example?** it needs both the flag and the `try`.

### Brute force

After every event look through all jobs for one that has a result. A promise does not tell its state, so you would have to record each result yourself and then search.

### Optimal

Write one `finish(winner, settle, outcome)`. It returns at once if a flag is set, sets the flag, calls `stop` inside `try` for every other runner, and settles. Attach it to every job through `Promise.resolve`, for success and for failure. Handlers of already settled jobs run in array order, which gives the tie rule for free.

## Writing The Solution

Read the input, call `raceAndStop`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: relying on the outer promise to ignore later calls; it does, but the stop calls written next to `resolve` still run again.

**A promise settles once, your side effects do not unless you make them.**

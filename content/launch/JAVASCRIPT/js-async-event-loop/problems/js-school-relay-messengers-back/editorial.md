## Problem

**How does each student call the next one and report back at the right round?**

```text
Input                 Output
1 2                   asha out
red 2 asha 0 ravi 1   ravi out
                      all sent
                      ring 1
                      ring 2
                      asha back 1
                      red done 2
```

Asha writes `out`, has no wait and calls Ravi inside the same moment. Ravi stops once. The bell's first ring runs, then Ravi returns, which wakes Asha one round later, after `ring 2`.

## Understand The Problem

- The calls go down during one run of code as long as the waits are zero.
- Every level of the way back takes its own round.

> **Note:** the number that comes back is the count of students below, not their names.

## Coming Up With The Solution

### Example 1: a line of three without waits

Three students, all with `wait` 0. The three `out` lines are written during the call itself. The last one returns `1` at once. The middle one still has to take one round, writes `back 1` and returns `2`. Only then can the first one be woken, one round later, to write `back 2`.

**Why this example?** even a finished call is awaited for one round, and the rounds add up level by level.

### Brute force

One loop could add all waits, pause that many times and write all the `back` lines together. It writes the right words, but the other houses and the bell lose their places between these lines.

### Optimal

Make the function call itself. It writes its `out` line, pauses in a loop, returns `1` at the end of the line, and otherwise awaits the call for the next student. An async function returns a promise, and awaiting it resumes one microtask after that promise is resolved. So the answer climbs one level a round.

## Writing The Solution

Read the input, call `relay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total waits) and the extra space is O(total students).

Common mistake: calling the next student before pausing, or adding an `await` to a plain return.

**Each await on the way back is one more round.**

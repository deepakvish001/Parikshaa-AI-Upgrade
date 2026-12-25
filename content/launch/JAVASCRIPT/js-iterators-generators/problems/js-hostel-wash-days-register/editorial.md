## Problem

**Which generator gives the washing days one at a time and writes `open` and `close` at the right moments?**

```text
Input     Output
1 2 3 7   made
6         open 0
make 0    1
next 0    5
next 0    7
next 0    close 0
next 0    done
next 0    done
```

The generator is made and nothing is noted. The first `next` notes `open` and gives day 1. Day 3 is skipped. The call after day 7 notes `close` and reports `done`.

## Understand The Problem

- The place of a note in the output shows when the code ran.
- A closed day is skipped, and the list goes on after it.

> **Note:** `rest` writes the `close` note only when the days really run out before it has `k` of them.

## Coming Up With The Solution

### Example 1: a short week

Take `first` 3, `gap` 1, `off` 4, `last` 5. Making the generator prints only `made`. The first `next` runs to `yield 3`, after noting `open`. The second runs on, skips day 4 and yields 5. The third leaves the loop, notes `close` and says `done`.

**Why this example?** it has a skipped day and both notes.

### Brute force

Push every good day into an array, note `close`, then `yield*` the array. The days are right, but the register is closed before anyone has seen a day, and all days are computed even if only one is wanted.

### Optimal

Write the body as the story: note `open`, loop over the days from `first` in steps of `gap`, `yield` a day when `day % off` is not zero, and after the loop note `close`. JavaScript freezes the body at each `yield` and wakes it at the next `next()`, so the loop variable keeps the place for you.

## Writing The Solution

Read the input, call `washDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(off) work per day given in the usual case and the extra space is O(1).

Common mistake: thinking that calling `washDays(...)` already runs the first lines. It only builds a paused generator.

**A generator runs just far enough to give the next value.**

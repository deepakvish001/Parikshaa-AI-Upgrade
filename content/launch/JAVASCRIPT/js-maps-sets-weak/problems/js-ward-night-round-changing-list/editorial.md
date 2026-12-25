## Problem

**In which order are patients visited when the list changes during the round?**

```text
Input   Output
3 3     5 2 9 5
5 8 2   2 9 5
5 D 8
5 A 9
2 B 5
```

The list starts as 5, 8, 2. The orders of 5 remove 8 and add 9, so the walk goes on to 2 and 9. Patient 2 moves 5 behind 9, and the walk meets 5 again.

## Understand The Problem

- Orders run only on the first visit, so the round always ends.
- `A` on a present number keeps its old place; only `B` moves it.
- The second line shows the `Set` after your function has changed it.

> **Note:** a number that was struck off and written again is a new entry at the end.

## Coming Up With The Solution

### Example 1: a patient who goes to the back

Take the list 1, 2 where patient 1 has the order `B 1`. The walk visits 1, deletes it and adds it, so the list is now 2, 1. The walk goes on to 2 and then reaches 1 again. The answer is 1 2 1.

**Why this example?** one number was visited twice, although a `Set` never holds it twice.

### Brute force

Keep an array and give every written entry a growing stamp. At each step search the array for the first stamp after the last one. It is right but searches the whole list each time, which is slow for 20000 patients.

### Optimal

A JavaScript `Set` keeps its insertion order, and its iterator stays valid while you change it: deleted items are skipped and new ones are reached. So walk `ward` itself. Keep a set `done` so orders run once. For `B`, `delete` returns `true` only when the number was there, and then `add` puts it at the end.

## Writing The Solution

Read the input, call `nightRound`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(n + q).

Common mistake: walking `[...ward]`, a frozen copy, which keeps struck off patients and misses new ones.

**A Set walk is live: what you delete ahead is gone, what you add will come.**

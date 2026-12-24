## Problem

**Build a diary of settings that answers what a setting was at any moment.**

```text
Input       Output
6           -1
S 1 10 40   40
S 1 20 70   40
G 1 15      70
G 1 20      -1
G 1 5       -1
G 2 30
```

The changes of setting 1 are at times 10 and 20. Time 15 falls between them, so the answer is 40; time 20 already counts the second change.

## Understand The Problem

- `change` gets times that only grow, over all settings.
- `valueAt` may ask about any moment, and a change at that exact moment counts.
- Every operation prints one number, `-1` when there is nothing to give.

> **Note:** Nothing is deleted, so memory grows with the number of changes. That is the price for answering about the past.

## Coming Up With The Solution

### Example 1: three changes and two questions

Ring volume changes at time 2 to 5, at time 6 to 1 and at time 9 to 7. At time 8 the last change not after 8 is at 6, so 1. At time 1 there is no change yet, so -1.

**Why this example?** One question falls between two changes and one before all of them, which are the two cases to get right.

### Brute force

Put all changes in one list and read it fully for every question. With 40000 operations this is hundreds of millions of steps.

### Optimal

Give each setting its own list. New changes go at the end, so the list stays sorted by time. For a question, binary search for the first time larger than the asked one and take the entry before it. If there is none, answer -1.

## Writing The Solution

Make one `SettingsLog`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:phone-setting-value-at-time-run]]

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: searching for the first time that is not smaller and using it. That gives a change from the future, or misses the change at that exact time.

**Keep history sorted by time, and the past is one binary search away.**

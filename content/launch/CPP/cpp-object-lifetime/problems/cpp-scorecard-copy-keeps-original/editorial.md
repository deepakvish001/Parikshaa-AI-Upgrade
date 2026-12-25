## Problem

**How do you make a copy of a card that can be changed without touching the original?**

```text
Input        Output
1 4          22 12 2
3 4 6 2      2 2
try 1 2 10   13
dup 1        12 12 3
edit 2 1 1
try 1 1 0
```

The card totals 12. `try` adds 10 to a copy, so 22 and 12, and the function holds a second array. `dup` keeps a copy, and editing it gives 13 while card 1 stays 12.

## Understand The Problem

- Passing by value and `new ScoreCard(*card)` both run the copy constructor.
- `sheets` counts arrays, so every object that owns one counts once.

> **Note:** inside `tryOut` one more array exists than before the call.

## Coming Up With The Solution

### Example 1: the original goes first

A card of 3 and 4 is copied, then binned. The copy still totals 7, because it holds its own array.

**Why this example?** a shared array would have been freed with the original.

### Brute force

Keep lists and copy them by hand at each use. It is correct, but the class then depends on every caller remembering to copy.

### Optimal

In the copy constructor take `overs`, allocate `new int[overs]`, copy the values one by one and add 1 to `sheets`. In the destructor `delete[]` the array and subtract 1. Then every copy, however made, is independent.

## Writing The Solution

Make one `ScoreCard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((q + n) * k) and the extra space is O((q + n) * k).

Common mistake: copying the pointer alone, or forgetting to count the array of the copy.

**Own an array, then write how it is copied and how it is freed.**

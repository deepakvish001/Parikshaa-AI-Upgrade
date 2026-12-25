## Problem

**How do you move patients between beds of wards and still find each one at once?**

```text
Input        Output
2 2 6        1 1 asha 0
A 7 asha 1   1 2 ravi 0
A 8 ravi 1   1 1 asha 1
N 7          2 1 asha 1
T 7 2        2 1 asha 1
F 7          1
W 1
```

Asha is in ward 1 bed 1 with one day. The transfer copies her whole struct to ward 2 bed 1, so the day stays, and ward 1 keeps only Ravi.

## Understand The Problem

- A bed knows its own ward and number, which never change.
- The patient moves; the bed stays where it is.

> **Note:** a transfer inside the same ward must not move the patient.

## Coming Up With The Solution

### Example 1: a swap across wards

Put `a` in ward 1 and `b` in ward 2 and swap them. The structs change places, so bed 1 of ward 1 now holds `b`. The table must say that `b` is there; without that, finding `b` would show the bed with `a`.

**Why this example?** the pointer table is the part that is easy to forget.

### Brute force

Check every bed of every ward for the id. With 200 wards of 500 beds that is 100000 beds for each command, and 40000 commands make 4 billion checks.

### Optimal

The hospital holds wards, a ward holds beds and its count, a bed holds its patient. A second array keeps `Bed *` for each id, `NULL` when the patient is not inside. `admit` and `transfer` walk only one ward for the free bed. A move copies the `Patient` value, frees the old bed and sets the pointer to the new one. A swap exchanges the two structs and then writes both pointers.

## Writing The Solution

Read the input, call `transfer`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * b) and the extra space is O(w * b + id).

Common mistake: keeping a pointer that still shows the old bed after a swap or a move.

**Keep one owner for the data and keep every pointer to it true after each change.**

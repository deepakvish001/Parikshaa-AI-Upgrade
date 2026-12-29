## Problem

**Load a batch so that cuts and second runs never pay a line twice or lose it.**

```text
Input
1
{"start": {"W1": 480}, "batches": [{"batch": "OT-7", "lines": [{"worker": "W1", "minutes": 60}, {"worker": "W2", "minutes": 90}, {"worker": "W1", "minutes": 30}]}], "runs": [{"batch": 0, "cut": null}, {"batch": 0, "cut": null}]}

Output
{"W1": 570, "W2": 90}
```

The first run brings `W1` to 570 and `W2` to 90, and the second run adds nothing.

## Understand The Problem

- Setting a value twice is harmless, adding twice is not. This loader adds.
- A line is known by its batch and its place, not by what it says.
- A cut can come between any two writes, never inside one.

> **Note:** In a real database the all-or-nothing write is a transaction. Many loaders also keep every line under its own key and work out the total from the lines, and then nothing is ever added twice.

## Coming Up With The Solution

### Example 1: a batch of three lines, cut after one write

Write 1 saves `W1` with 60 and the note "1 line done". The power fails. The next run reads the note, begins at the second line, and writes the total and "2 lines done" together, then "3 lines done".

**Why this example?** At each moment the note and the totals tell the same story, so the next run can trust the note.

### Brute force

Work out the right answer from outside: each batch once on top of the first totals. That is a good test for a loader, but a loader cannot go back to the first totals, because other batches have come since.

### Optimal

Read the note of this batch, 0 if there is none. From that line on, read the worker's total, and write the new total and the note in one write.

## Writing The Solution

Read the input, call `load`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(lines) per run and the extra space is O(1) keys per batch.

Common mistake: Noting only "batch finished" at the end. It stops a second full run, but after a cut the note is missing, and the lines before the cut are paid again.

**The effect and the note about it belong in one write.**

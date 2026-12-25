## Problem

**Add up the lengths of all the notes of the tune.**

```text
Input       Output
5           17
L Q Q H T
```

The notes L, Q, Q, H and T last 8, 2, 2, 4 and 1 short beats, so the tune lasts 17.

## Understand The Problem

- `n` is the number of notes.
- Every note is one of four letters, each with a fixed value.
- The letters are separated by spaces.

> **Note:** Only the type of a note matters, not its place in the tune.

## Coming Up With The Solution

### Example 1: a short tune

Take the notes H, T, T and L. Start at 0. H adds 4, so the total is 4. Each T adds 1, giving 5 and then 6. L adds 8, so the answer is 14.

**Why this example?** It uses three different letters and shows one letter appearing twice.

### Brute force

Count each letter separately with four counts, then multiply every count by its value and add. It is right but reads the list four times.

### Optimal

Keep a total that starts at 0. For each note, use a switch or an if ladder to choose 8, 4, 2 or 1, and add it to the total. After the last note print the total. The largest total is 800.

## Writing The Solution

Read the input, call `tuneLength`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tabla-notes-total-short-beats-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: forgetting `break` in a switch, so one letter adds several values.

**A switch is a clean way to turn a letter into a number.**

## Problem

**Run the commands on a song queue that can be reversed.**

```text
Input    Output
6        8
ADD 5    5
ADD 8    1
NEXT 3
FLIP
PLAY
PLAY
```

The queue grows to 3, 5, 8, because `NEXT` puts 3 in front. The flip turns it into 8, 5, 3. The plays remove 8 and 5.

## Understand The Problem

- `ADD` and `NEXT` work on the back and front as they are **now**, after any flips.
- `FLIP` reports nothing.
- The last line of the output is the number of songs left.

> **Note:** A second flip brings the old order back.

## Coming Up With The Solution

### Example 1: a flip followed by a priority song

Add 1 and 2, giving 1, 2. Flip: 2, 1. `NEXT 9` gives 9, 2, 1. A `PLAY` reports 9. Stored without moving, the songs are 1, 2, 9, read from the right.

**Why this example?** The song added after a flip must go to the real back to be first.

### Brute force

Keep a list and reverse it at every `FLIP`. With 66000 songs and 33000 flips that is about 2 billion moves.

### Optimal

Keep the songs in a two-ended queue and never turn them round. A flag says whether the real order is backwards. `FLIP` changes the flag. `PLAY` takes from the right end when the flag is on, else from the left. `ADD` goes to the right end when the flag is off, and `NEXT` when it is on. Every command costs a constant amount.

## Writing The Solution

Read the input, call `jukebox`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:jukebox-queue-that-flips-over-run]]

The time complexity is O(q) and the extra space is O(q).

Common mistake: letting `NEXT` use the real front even while the queue is flipped.

**A reversal can be a note about how to read, not work on the data.**

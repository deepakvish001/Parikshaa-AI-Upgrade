## Problem

**Keep notes that end by time or by views, and store each text once for as long as a live note needs it.**

```text
Input                Output
10                   added
add 0 a hello 10 2   added
add 1 b hello 5 0    1 5
sweep 1              hello
open 2 a             hello
open 3 a             none
open 4 a             1 5
sweep 4              kept
keep 5 b 2           0 0
sweep 7              none
open 7 b
```

At 4 the note `a` is over, but `b` has the same text, so the shelf still holds 1 text. At 7 `b` ends as well and the shelf is empty.

## Understand The Problem

- A note is small: a name, an end, the views left, and the number of a text.
- A text has no end of its own. It stays as long as its count of users is above 0.
- The check in `open` keeps the promise to the student; the sweep only gives space back.

> **Note:** Let one method take a note out, for every reason. Then the count of users cannot go wrong in one of them.

## Coming Up With The Solution

### Example 1: an old pair in the heap

`x` is added at 0 with life 4, and `keep` at 1 gives it the end 9. The heap has 4 and 9. A sweep at 5 takes out the pair 4, looks at `x`, sees the end 9, and leaves it. A sweep at 9 takes the second pair and lets `x` go.

**Why this example?** The heap only says when to look. The note itself says whether it is over.

### Brute force

Keep all notes in a list and look at each one in every call. With 10000 lines that is up to 10000 rows for one sweep, though perhaps one note has ended.

### Optimal

A dict from text to number finds an equal text at once, and a count for each number tells when to drop it. Push a pair into the heap at each `add` and `keep`, never search for the old one. A sweep takes pairs whose time has come and checks the note.

## Writing The Solution

Make one `Notes`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(log q) per call on average and the extra space is O(q).

Common mistake: Dropping the text together with the first note that ends. Tests with different texts pass, and then a student opens an empty page.

**Notes end, texts are only counted: drop a text when nobody points to it any more.**

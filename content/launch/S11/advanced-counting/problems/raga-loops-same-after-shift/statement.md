A tune is a **loop** of `n` notes, and every note is one of `k` pitches `0, 1, ..., k-1`. The loop has no real first note.

Two loops sound the same if one becomes the other after doing these, in any amount:

- **turning** the loop, so that it starts at another note;
- **raising** every note by the same number of pitches, where pitch `k-1` raised by 1 becomes pitch `0`.

The order of the notes is never reversed.

**Find how many different sounding loops there are, modulo `1000000007`.**

Write the function `countLoops(n, k)` (in Python and C: `count_loops`) that returns this number.

For each note, print `0` if it is rejected, else how many levels tank `x` can still have.

- `n` tanks have unknown water levels, **whole numbers** of centimetres. Tank `i` is at least `0` and at most `h[i]`.
- `q` notes are read one by one. A note `x y d` says: level of tank `y` minus level of tank `x` is exactly `d`.
- A note is **accepted** if levels exist for all tanks, inside their limits, that satisfy it and all notes accepted before it. Otherwise it is rejected and ignored for ever.

For an accepted note, count the different levels of tank `x` using all notes accepted so far.

Write the function `checkNotes(h, notes)` (in Python and C: `check_notes`). **Return the `q` numbers.**

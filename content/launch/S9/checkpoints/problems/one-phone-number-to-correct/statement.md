**Find the largest number of nurses, counting nurse `1`, who can come to know about an alert, if at most one nurse's number is changed.**

- There are `n` nurses, numbered `1` to `n`. Each nurse `i` has one number to call: nurse `f_i`, always someone else.
- Nurse `1` gets the alert and calls nurse `f_1`, who calls their own number, and so on.
- The chain stops when the person called already knows about the alert.
- Before this, the number of **at most one nurse** may be changed to any other nurse (not to that nurse themself).

Write the function `mostInformed(n, f)` (in Python and C: `most_informed`) that returns this number.

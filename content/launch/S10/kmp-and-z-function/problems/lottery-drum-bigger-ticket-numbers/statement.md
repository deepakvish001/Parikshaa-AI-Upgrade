Count the different numbers, strictly bigger than your ticket, that can be read by rotating its digits.

The ticket is the string `s` of `n` digits, placed around a ring. Zeros at the front are allowed.

The mark may be turned to any of the `n` places. The number read from place `i` is the digits from `i` to the end, followed by the digits before `i`. All such numbers have exactly `n` digits.

A number that can be read from several places counts once. **Return the count.**

Write the function `biggerRotations(s)` (in Python and C: `bigger_rotations`).

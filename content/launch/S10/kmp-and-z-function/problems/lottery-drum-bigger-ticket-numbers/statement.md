A village fair prints each lottery ticket as `n` digits around a ring. Your ticket number is the string `s`: the digits read from the marked place. Zeros at the front are allowed.

The seller may turn the mark to any of the `n` places. The number read from place `i` is the digits from `i` to the end, followed by the digits before `i`. All such numbers have exactly `n` digits.

**Count how many different numbers that are strictly bigger than your ticket can be read from the ring.** A number that can be read from several places counts once.

Write the function `biggerRotations(s)` (in Python and C: `bigger_rotations`) that returns the count.

Count the different binary trees that give exactly two given lists, modulo `1000000007`.

The tree starts with one ancestor. Every person has at most one **left** and one **right** child. The `n` people have different numbers from `1` to `n`.

- The elder aunt names a person first, then everyone on their left side, then everyone on their right side.
- The younger aunt names everyone on the left side first, then everyone on the right side, and the person last.

**Print the number of trees that give exactly these two lists, modulo `1000000007`.** A child on the left and a child on the right make different trees. At least one tree fits.

Write the function `countFamilies(first, last)` (in Python and C: `count_families`).

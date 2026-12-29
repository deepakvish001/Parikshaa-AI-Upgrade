**Print the most common letter of a line, as a small letter, and how many times it appears.**

Small and capital count as one letter, so `M` and `m` are the same. **Skip** digits, spaces and signs. On a tie, print the letter **first in the alphabet**. If there are **no letters at all**, print `NONE`.

Write two functions:

- `letterCounts(s)` returns 26 counts, where box `i` counts letter `'a' + i` in both cases;
- `bestIndex(cnt)` returns the box with the biggest count (the earlier box on a tie), or `-1` if every box is 0.

The surrounding program reads the whole line, calls your functions and prints the answer.

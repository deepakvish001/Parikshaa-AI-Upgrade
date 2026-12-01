Before a cricket match in Ranchi, fans paint a long banner. The banner shop charges for paint by the letter, so the owner, Mr. Tirkey, wants to know which letter he needs **the most stencils** for.

Small and capital letters use the **same stencil**, so `M` and `m` count as one letter. Digits, spaces and signs need no letter stencil, so **skip them**.

**Print the most common letter, as a small letter, and how many times it appears.**

If two or more letters share the biggest count, print the one that comes **first in the alphabet**. If the line has **no letters at all**, print `NONE`.

Write two functions:

- `letterCounts(s)` returns 26 counts, where box `i` counts the letter `'a' + i` in both cases;
- `bestIndex(cnt)` returns the box with the biggest count (the earlier box on a tie), or `-1` if every box is 0.

The program around them reads the whole line, calls your functions and prints the answer.

There are `n` saved places, each with a unique name and a popularity score. **For every place, find the smallest number of letters of its own name that must be typed until the place is shown.** If it is not shown even after its whole name, the answer is `-1`.

- After every letter, and before the first one too, the app shows at most `k` places.
- Their names **start with** the typed letters.
- It picks the most popular ones. For equal popularity, the alphabetically smaller name comes first.

Write the function `lettersNeeded(k, names, score)` (in Python and C: `letters_needed`) that returns one number per place, in the given order.

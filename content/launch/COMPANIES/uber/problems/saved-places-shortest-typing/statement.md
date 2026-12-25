A ride app has `n` saved pickup places, each with a unique name and a popularity score. A rider types a name letter by letter. After every letter, and before the first one too, the app shows at most `k` places. Their names **start with** the typed letters. It picks the most popular ones. Equal popularity is decided by the name: the alphabetically smaller comes first.

**For every place, find the smallest number of letters of its own name that a rider must type until the place is shown.** If it is not shown even after its whole name, the answer is `-1`.

Write the function `lettersNeeded(k, names, score)` (in Python and C: `letters_needed`) that returns one number per place, in the given order.

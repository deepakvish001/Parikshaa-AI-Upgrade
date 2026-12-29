**Find the total number of letters said for all flights.**

- There are `n` flights, each with a different code of small letters.
- For each flight, only the shortest start of its code that is **not the start of any other code** is said.
- If no such start exists, because the whole code is the start of a longer code, the whole code is said.

Write `lettersSpoken(n, codes)` (in Python and C: `letters_spoken`) that returns this total.

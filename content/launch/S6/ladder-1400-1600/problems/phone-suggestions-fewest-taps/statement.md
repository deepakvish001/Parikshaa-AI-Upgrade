**For every friend, find the fewest taps needed to call them.**

- There are `n` friends. Friend `i` has a name of small letters and has been called `c[i]` times. All names are different.
- After each letter typed, the phone shows up to **three** names that start with the typed text, ordered by calls, most first. Equal calls are in alphabetical order.
- To call a friend, either:
  - type some letters (at least one), then pick the friend from the list. Each letter is 1 tap, and picking place 1, 2 or 3 costs 1, 2 or 3 taps;
  - or type the whole name and press the call button, which costs 1 more tap.

Write `fewestTaps(n, names, calls)` (in Python and C: `fewest_taps`) that returns one number for each friend, in input order.

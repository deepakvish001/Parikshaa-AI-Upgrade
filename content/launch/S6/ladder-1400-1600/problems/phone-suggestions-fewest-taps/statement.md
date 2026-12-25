Your phone has `n` saved friends. Friend `i` has a name of small letters and has been called `c[i]` times. All names are different.

After each letter you type, the phone shows up to **three** names that start with the typed text. They are ordered by calls, most first. Names with equal calls are in alphabetical order.

To call a friend you have two ways:

- type some letters (at least one), then pick the friend from the list. Each letter is 1 tap, and picking the name in place 1, 2 or 3 costs 1, 2 or 3 taps;
- type the whole name and press the call button, which costs 1 more tap.

**For every friend, find the fewest taps.**

Write the function `fewestTaps(n, names, calls)` (in Python and C: `fewest_taps`) that returns one number for each friend, in input order.

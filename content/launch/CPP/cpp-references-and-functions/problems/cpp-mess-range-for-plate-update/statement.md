There are `n` plates on the long table of the mess, each with some rotis. The cook walks past them again and again.

**Write the function `int playRound(vector<int>& plates, int kind, int x)`.**

- Kind `1`, serving: put `x` more rotis on every plate.
- Kind `2`, a limit: every plate with more than `x` rotis is brought down to `x`.
- Kind `3`, only a guess: how many rotis would be left if every student ate `x` rotis from their plate? A plate with fewer than `x` becomes empty, never below zero. The plates must **not** change.

For kinds `1` and `2` return the number of rotis on all plates after the round. For kind `3` return the guessed number.

The program reads the plates and the rounds, calls your function and prints.

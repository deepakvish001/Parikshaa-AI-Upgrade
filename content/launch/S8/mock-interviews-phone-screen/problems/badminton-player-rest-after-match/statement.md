**Find the largest total a player can earn from `n` tournaments given in date order.**

- Playing tournament `i` earns `fee[i]` rupees.
- After playing it, the player must **skip the next `rest[i]` tournaments**.
- Any tournament may also be skipped by choice.
- A rest that runs past the last tournament is allowed.

Write the function `bestEarning(n, fee, rest)` (in Python and C: `best_earning`) that returns this total.

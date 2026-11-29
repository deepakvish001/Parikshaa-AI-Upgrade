Coach Sandhu runs the cricket club of a school in Ludhiana. Before every match he must pick a team of `r` players from a squad of `n`. The order does not matter: a team is just a group of players. Two teams are different when at least one player is in one and not in the other.

The coach likes to know how many choices he has. **For each question, print the number of different teams of `r` players out of `n`.** This number is called C(n, r), or "n choose r".

Write a function `nCr(n, r)`. Do not compute big factorials: 21! is already too big for a 64-bit integer, and `n` goes up to 60. Build the answer step by step with `c = c * (n - i) / (i + 1)`, and use C(n, r) = C(n, n - r) to keep the loop short.

Picking 0 players is exactly 1 way (the empty team), so C(n, 0) = 1. The answer can be as big as 118264581564861424, so keep it in `long long` / `long` (`BigInt` in JavaScript).

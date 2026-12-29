**For each question `(u, s)`, find the first day on which the circle of user `u` has at least `s` verified users.** Day `0` means before any friendship. If it never happens, the answer is `-1`.

- There are `n` users. Some of them are **verified**.
- On day `i` (from 1 to `m`) two users become friends.
- A user's **circle** is everyone reachable from them through friendships, including themselves. Circles only grow.
- There are `q` questions.

Write the function `firstDays(verified, friendships, questions)` (in Python and C: `first_days`) that returns one day per question, in order.

An app has `n` users. Some of them are **verified**. On day `i` (from 1 to `m`) two users become friends. A user's **circle** is everyone reachable from them through friendships, including themselves.

Circles only grow. There are `q` questions `(u, s)`: on which day does the circle of user `u` **first** have at least `s` verified users? Day `0` means before any friendship. If it never happens, the answer is `-1`.

**Answer every question.**

Write the function `firstDays(verified, friendships, questions)` (in Python and C: `first_days`) that returns one day per question, in order.

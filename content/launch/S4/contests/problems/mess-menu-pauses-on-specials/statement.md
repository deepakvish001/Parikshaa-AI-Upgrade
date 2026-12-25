The mess cooks `m` dishes in a fixed order: dish `1`, then `2`, ..., then `m`, then dish `1` again, one dish a day. Days are numbered from `1`.

Every `s`-th day (days `s`, `2s`, `3s`, ...) is a **feast day**. A feast is served instead of the menu, and the menu **waits**: the next day continues with the dish that was due on the feast day.

You get `t` questions. For each question `l r x`, **find on how many of the days `l` to `r` (both included) the mess serves dish `x`.**

Write the function `dishDays(m, s, queries)` (in Python and C: `dish_days`) that returns one answer for each question.

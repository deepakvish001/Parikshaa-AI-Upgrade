**For each question `l r x`, find on how many of the days `l` to `r` (both included) the mess serves dish `x`.** Write the function `dishDays(m, s, queries)` (in Python and C: `dish_days`) that returns one answer for each question.

The mess cooks `m` dishes in a fixed cycle: `1`, `2`, ..., `m`, then `1` again, one a day, days numbered from `1`. Every `s`-th day (`s`, `2s`, `3s`, ...) is a **feast day**: a feast replaces the menu, and the menu **waits**, so the next day serves the dish that was due. There are `t` questions.

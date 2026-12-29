From every camp of a tree, follow the biggest side until you must stop, and report where.

- `n` camps are joined by `n - 1` paths, so there is one route between any two camps.
- A herd starts at some camp and never walks back on the path it just used.
- The **size** of a path is the number of camps that can be reached through it, without coming back to the current camp.
- The herd takes the path with the largest size. On a tie it goes to the camp with the smallest number. With no path left, it stops.

**For every starting camp from `1` to `n`, find the camp where the herd stops.** Each start is a separate walk.

Write the function `stopCamps(n, paths)` (in Python: `stop_camps`; C fills an array) that returns the `n` answers.

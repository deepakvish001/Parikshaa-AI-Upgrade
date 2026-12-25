A forest has `n` camps joined by `n - 1` paths, so there is exactly one route between any two camps. A herd of elephants starts at some camp and never walks back on the path it just used.

At each camp the herd looks at every other path. The **size** of a path is the number of camps that can be reached through it, without coming back to the current camp. The herd takes the path with the largest size. If several paths have that size, it takes the one leading to the camp with the smallest number. When there is no path left to take, the herd stops.

**For every starting camp from `1` to `n`, find the camp where the herd stops.** Each start is a separate walk.

Write the function `stopCamps(n, paths)` (in Python: `stop_camps`; C fills an array) that returns the `n` answers.

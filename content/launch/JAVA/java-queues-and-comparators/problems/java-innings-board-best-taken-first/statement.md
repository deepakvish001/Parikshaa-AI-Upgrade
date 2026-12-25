A cricket club keeps a board of innings that are waiting for an award. Again and again a new innings is pinned up, or the best one is taken down.

**Write the class `Board`** with two methods. `void add(String name, int runs, int balls)` pins an innings. `String take()` removes the best innings and returns its name, or `null` when the board is empty.

The best innings has the **most runs**. Among equal runs, the one with **fewer balls** is better. If both are equal, the name that comes first alphabetically is better. All names are different.

The program around the class reads the commands and prints `none` for `null`.

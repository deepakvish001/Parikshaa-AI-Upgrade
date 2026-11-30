Rakesh runs a cold storage for grapes near Nashik. A logger writes down the temperature again and again. The logger is old, and sometimes it writes a wild number, far too hot or far too cold. Rakesh knows the room can only be between `lo` and `hi`, so he cleans the list like this:

- a reading **below `lo`** becomes `lo`;
- a reading **above `hi`** becomes `hi`;
- a reading from `lo` to `hi` stays as it is.

**Print the readings after this cleaning, in the same order.**

Write the function `clampAll(a, lo, hi)`. It gets the array `a` of readings and the two bounds, and returns nothing. It must **change the caller's array in place**. The program around it reads the input, calls `clampAll(a, lo, hi)` once and prints `a` on one line with single spaces.

Readings and bounds can be negative. A reading exactly equal to `lo` or `hi` is inside the range. `lo` can be equal to `hi`; then every reading becomes that value.

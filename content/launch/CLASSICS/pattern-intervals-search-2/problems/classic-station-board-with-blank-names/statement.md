A railway station has an old board with `n` lines, numbered `0` to `n - 1`. Each line is either blank or shows the name of a station. The names that are on the board are all different and are in dictionary order from top to bottom. Stopped trains have been removed, so there can be long stretches of blank lines anywhere.

Passengers ask `q` questions. Each question is one station name.

**For every asked name, give the number of the line that shows it, or `-1` if it is not on the board.**

Write the function `findStations(board, names)` (in Python and C: `find_stations`). A blank line is the empty string `""` in `board`. Return the `q` answers in the order of the questions. In C write them into the array `answer`.

Find the line of each asked name in a sorted list that has blanks in it. A board has `n` lines, numbered `0` to `n - 1`. Each line is either blank or shows a station name. The names on the board are all different and are in dictionary order from top to bottom. There can be long stretches of blank lines anywhere.

You get `q` questions, each one station name.

**For every asked name, give the number of the line that shows it, or `-1` if it is not on the board.**

Write the function `findStations(board, names)` (in Python and C: `find_stations`). A blank line is the empty string `""` in `board`. Return the `q` answers in the order of the questions. In C write them into the array `answer`.

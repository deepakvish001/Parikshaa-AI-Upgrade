A railway telegraph clerk receives branch line maps, one after another, with no gap between them.

One map is sent like this. A station is sent as its **code** (a positive number), followed by everything on its left line and then everything on its right line. A line that does not exist is sent as `0`. A map with no station at all is just a single `0`, and it still counts as one map. A map is **complete** when nothing in it is still awaited. The very next number then starts a new map.

The power goes off, so the last map may be unfinished.

**Find the number of complete maps, and the fewest `0`s that must still arrive to finish the last map** (`0` if nothing is awaited). Codes may repeat.

Write the function `readMaps(signal)` (in Python and C: `read_maps`) that returns these two numbers.

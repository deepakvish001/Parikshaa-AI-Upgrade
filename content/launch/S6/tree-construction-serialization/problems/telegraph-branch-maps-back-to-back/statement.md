Read a stream of binary tree maps sent with no gap. Find the number of complete maps and how many `0`s are still needed.

One map is sent like this:

- A station is sent as its **code** (a positive number), then everything on its left line, then everything on its right line.
- A missing line is sent as `0`.
- A map with no station is a single `0`, and it still counts as one map.
- A map is **complete** when nothing in it is still awaited. The next number starts a new map.

The power goes off, so the last map may be unfinished.

**Return the number of complete maps, and the fewest `0`s that must still arrive to finish the last map** (`0` if nothing is awaited). Codes may repeat.

Write the function `readMaps(signal)` (in Python and C: `read_maps`) that returns these two numbers.

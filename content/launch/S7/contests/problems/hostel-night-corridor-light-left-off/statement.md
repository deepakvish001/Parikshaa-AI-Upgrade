Count the paths from the top-left to the bottom-right cell that leave the corridor light off, modulo `1000000007`.

The grid has `r` rows and `c` columns. You move only **right or down**, one cell at a time. Each cell is:

- `.`: a plain tile;
- `#`: a locked area you cannot step on;
- `S`: a switch. Stepping on it turns the light **on if it was off, and off if it was on**.

The light is off before you enter. A switch on the first or last cell works too.

**Return the number of different paths that end with the light off, modulo `1000000007`.**

Write the function `darkWays(floor)` (in Python and C: `dark_ways`) that returns this count.

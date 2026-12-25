It is late at night in the hostel. The ground floor is a grid with `r` rows and `c` columns. You enter at the top-left cell, and your room is the bottom-right cell. You only move **right or down**, one cell at a time.

Each cell is one of these:

- `.`: a plain tile;
- `#`: a locked area, you cannot step on it;
- `S`: a switch tile. Stepping on it turns the corridor light **on if it was off, and off if it was on**.

The light is off before you enter. The warden will catch you if the light is still on when you reach your room. **Count the different paths to your room that leave the light off.** A switch on the first or the last cell works too. Give the count modulo `1000000007`.

Write the function `darkWays(floor)` (in Python and C: `dark_ways`) that returns this count.

**Find the fewest rolls so that a cube box starting on `S` stands on `T` with its lid on top.** If it cannot be done, the answer is `-1`.

- The floor has `r` rows and `c` columns. The box fills one square. One of its six faces is an open **lid**, which is on top at the start.
- You can only roll it over an edge onto the next square up, down, left or right.
- It turns with each roll. With the lid on top, rolling right makes the lid face right. Rolling right again would make it face the floor. Rolling left instead brings it back on top.
- A lid facing the top or bottom edge of the floor stays there when you roll left or right. A lid facing the left or right side stays there when you roll up or down.
- **The lid must never face the floor.** Walls `#` and the outside of the floor cannot be used.

Write `fewestRolls(floor)` (in Python and C: `fewest_rolls`) that returns this number.

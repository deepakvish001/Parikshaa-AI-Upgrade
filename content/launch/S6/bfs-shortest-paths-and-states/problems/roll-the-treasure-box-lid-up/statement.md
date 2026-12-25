A heavy treasure box is a cube that fills one square of a floor with `r` rows and `c` columns. One of its six faces is an open **lid**. The box starts on `S` with the lid on top.

You can only roll it over an edge onto the next square up, down, left or right. It turns with each roll. For example, if the lid is on top and you roll right, the lid now faces right. Roll right again and the lid would face the floor. Rolling left instead brings it back on top. A lid that faces the top or bottom edge of the floor stays where it is when you roll left or right. In the same way, a lid that faces the left or right side stays there when you roll up or down.

**The lid must never face the floor.** Walls `#` and the outside of the floor cannot be used. **Find the fewest rolls so that the box stands on `T` with the lid on top.** If it cannot be done, the answer is `-1`.

Write the function `fewestRolls(floor)` (in Python and C: `fewest_rolls`) that returns this number.

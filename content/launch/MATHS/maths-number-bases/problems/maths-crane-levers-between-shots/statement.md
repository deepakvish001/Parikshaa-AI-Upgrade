A camera crane has levers `0`, `1`, `2` and so on, as many as needed, each set to a whole number from `0` to `b - 1`. Lever `i` set to `d` moves the camera by `d × (-b)^i` centimetres, so with `b = 2` one step of levers `0, 1, 2, 3` is worth `1, -2, 4, -8`. The position is the total of all levers. Every whole number, positive, zero or negative, has exactly one setting.

The camera starts at `0` with all levers at `0`. One **click** changes one lever by 1 up or down.

**Find the total number of clicks needed to go through all the shot positions in order.** Between two shots every lever moves straight from its old number to its new one.

Write the function `totalClicks(b, x)` (in Python and C: `total_clicks`), where `x` is the list of shot positions.

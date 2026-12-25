A camera crane on a film set has many levers in a row: lever `0`, lever `1`, lever `2` and so on, as many as needed. Each lever is set to a whole number from `0` to `b - 1`. If lever `i` is set to `d`, it moves the camera by `d × (-b)^i` centimetres. So with `b = 2` one step of the levers `0, 1, 2, 3` is worth `1, -2, 4, -8`. The camera position is the total of all levers.

Every whole number, positive, zero or negative, has exactly one setting of the levers. At the start the camera is at `0` and every lever is at `0`. The director gives the positions of the shots, in order.

One **click** changes one lever by 1 up or down. **Find the total number of clicks needed to go through all the shots in order.** Between two shots every lever moves straight from its old number to its new number.

Write the function `totalClicks(b, x)` (in Python and C: `total_clicks`), where `x` is the list of shot positions.

A robot moves on `R` rows and `C` columns: `#` wall, `.` free, `*` switch pad, `S` start (free). It starts on `S` facing east, with its **turn switch** set to right. **Find where it is after exactly `t` seconds, which way it faces, and how many turns it has made.**

Each second it does exactly one thing:

- If the next cell in its direction is a wall or outside the floor, it does not move. It turns 90 degrees to the side the switch shows, and then the switch flips (right becomes left, left becomes right). This is one **turn**.
- Otherwise it moves one cell forward. If the cell it enters is a pad `*`, the switch flips.

Write the function `robotReport(grid, t)` (in Python and C: `robot_report`). Rows and columns are counted from 1. The direction is `N`, `E`, `S` or `W`.

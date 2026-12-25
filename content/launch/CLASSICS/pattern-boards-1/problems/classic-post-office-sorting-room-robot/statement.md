After the festival rush, the sorting room of the post office is full of torn paper. A small sweeper robot stands somewhere in it. The room is a grid of cells. Some cells are free and the others hold parcel racks. **You do not know the size of the room, its racks, the robot's cell or the direction it faces.**

You control the robot only with four calls:

- `robotMove()` moves one cell forward and returns `true`. If there is a rack or a wall ahead, the robot stays and it returns `false`.
- `robotTurnLeft()` and `robotTurnRight()` turn the robot by 90 degrees without moving it.
- `robotClean()` cleans the current cell.

(In Python and C the names are `robot_move`, `robot_turn_left`, `robot_turn_right` and `robot_clean`.)

**Clean every free cell that the robot can reach, and finish on its starting cell facing its starting direction.** The robot may make only a limited number of calls: `20 × R × C + 20`, where `R` and `C` are the sides of the room. Past that limit the program prints `Too many questions` and stops.

Write the function `cleanRoom()` (in Python and C: `clean_room`). It returns nothing. The room in the input is read by the starter, which also prints the result.

**Move every robot to a new spot so that no robot stays on its own spot and all robots together use exactly `K` steps. Find any such arrangement, or report that there is none.** There are several test cases.

- `n` robots stand on spots `1` to `n`, one robot on each spot.
- After the walk every spot again holds exactly one robot.
- A robot that walks from spot `i` to spot `p` uses `|p - i|` steps.

Write the function `newSpots(n, K)` (in Python and C: `new_spots`) that returns the new spot of the robot on spot 1, then of the robot on spot 2, and so on. Return an empty list if it is impossible.

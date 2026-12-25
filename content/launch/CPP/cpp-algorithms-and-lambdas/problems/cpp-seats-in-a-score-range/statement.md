A college quiz club has a merit list of `n` scores, written **from the highest to the lowest**. Seat 1 holds the highest score, seat 2 the next one, and so on. Equal scores sit in neighbouring seats.

Each of `q` mentors asks for all students whose score is from `lo` to `hi`, both included.

**Write the function `seatRange(score, lo, hi)`.** It returns a `pair<int, int>`: the number of such students, and the smallest seat number among them. If there is no such student, it returns `{0, 0}`. The program around it reads the list once and calls your function for every mentor.

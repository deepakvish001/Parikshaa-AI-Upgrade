Choose which corridors of a tree get an intercom line so that line costs plus fines are as small as possible.

- There are `n` rooms joined by `n - 1` corridors, and every room can reach every other.
- A line lies **only along a corridor** and joins its two rooms. On corridor `j` it costs `w[j]` rupees. A corridor gets one line or none.
- Room `i` asked for exactly `want[i]` lines. It need not be met.
- For every line **more or fewer** than that, the hostel pays the room `fine[i]` rupees.
- A room may ask for more lines than it has corridors.

**Return the smallest total money.**

Write the function `cheapestLines(n, want, fine, corridors)` (in Python and C: `cheapest_lines`) that returns it.

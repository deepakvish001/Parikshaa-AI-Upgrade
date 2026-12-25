A hostel has `n` rooms joined by `n - 1` corridors, and every room can be reached from every other. The warden is putting up intercom lines. A line can be laid **only along a corridor**, it joins the two rooms at its ends, and laying it along corridor `j` costs `w[j]` rupees. Each corridor gets one line or none.

Room `i` has asked for exactly `want[i]` lines. The warden does not have to agree, but for every line **more or fewer** than that in room `i`, the hostel pays that room a fine of `fine[i]` rupees. A room may ask for more lines than it has corridors.

**Find the smallest total money: the cost of the lines laid plus all the fines.**

Write the function `cheapestLines(n, want, fine, corridors)` (in Python and C: `cheapest_lines`) that returns it.

A chess camp in Nagpur has `m` juniors, `m` seniors and lasts `m` days. A wall chart shows `m + 1` seats, numbered `1` to `m + 1`, and `m` lines. Each line joins two seats. You can go from any seat to any other along the lines, in exactly one way.

The chart has a special shape: some seats form a **row**, each joined to the next, and every seat outside the row is joined by its only line to a seat of the row. You are not told which seats form the row.

Every day `m + 1` different players take the seats, and each line is a game between the two players it joins. A game is always between a junior and a senior. Seat `1` always gets a junior.

**Print a seating for every day so that each junior plays each senior exactly once during the camp.** The chart is the same every day.

Write the function `campSheets(m, lines)` (in Python and C: `camp_sheets`) that returns the seating of every day.

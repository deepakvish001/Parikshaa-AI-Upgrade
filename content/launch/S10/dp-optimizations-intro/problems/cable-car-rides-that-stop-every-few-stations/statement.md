A long cable car line has stations `1` to `n`, going up a hill. At each station `i` before the top, one kind of car is waiting. It goes only upward and stops only every `s[i]` stations: you may get off at station `i + s[i]`, `i + 2·s[i]`, and so on, up to the `m[i]`-th stop, and never beyond station `n`.

When you get off, you may take the car that waits at that station. You start at station `1`.

**Count the different trips that end at station `n`.** Two trips are different if the sets of stations where you get off are different. Print the count modulo `1000000007`.

Write the function `countTrips(n, s, m)` (in Python and C: `count_trips`). The lists `s` and `m` have `n − 1` values.

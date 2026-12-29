Count the different trips from station `1` to station `n`.

- The stations are `1` to `n`. At each station `i` before `n` there is one kind of car.
- It goes only upward: from `i` you may get off at `i + s[i]`, `i + 2·s[i]`, and so on, up to the `m[i]`-th stop, and never beyond `n`.
- Where you get off, you may take the car waiting there.

**Count the different trips that end at station `n`.** Trips differ if the sets of stations where you get off differ. Print the count modulo `1000000007`.

Write the function `countTrips(n, s, m)` (in Python and C: `count_trips`). The lists `s` and `m` have `n − 1` values.

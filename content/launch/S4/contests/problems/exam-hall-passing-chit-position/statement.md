**Find the seat that holds the chit after exactly `t` seconds. Print `0` if the chit is on the teacher's table by then.** Write the function `whereIsChit(n, s, t, dirs)` (in Python and C: `where_is_chit`) that returns this number.

`n` students sit in a row at seats `1` to `n`, left to right. Each always passes a chit to the neighbour on the **left** (`L`) or **right** (`R`), as `dirs` says. The chit starts at seat `s`, and every second its holder passes it once. Passed left from seat `1`, or right from seat `n`, it lands on the teacher's table and stays there.

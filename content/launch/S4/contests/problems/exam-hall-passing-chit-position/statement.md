`n` students sit in one row in an exam hall, at seats `1` to `n` from left to right. Each student has made up his mind: if a chit reaches him, he passes it to the neighbour on his **left** (`L`) or on his **right** (`R`). He never changes this.

The chit starts with the student at seat `s`. Every second, the student holding it passes it once. If it is passed left from seat `1`, or right from seat `n`, it lands on the teacher's table and stays there.

**Find the seat that holds the chit after exactly `t` seconds. Print `0` if the chit is on the teacher's table by then.**

Write the function `whereIsChit(n, s, t, dirs)` (in Python and C: `where_is_chit`) that returns this number.

A bus stand writes every time as `HH:MM`, always two digits, a colon and two digits. The program stores one as `struct BusTime { int hour; int minute; };`.

**Write `operator>>` and `operator<<` for `BusTime`.** `in >> t` reads one time such as `07:05` from the stream `in` into `t`. `out << t` writes `t` to the stream `out` in the same form. Both must allow a chain such as `in >> a >> b` and `out << a << " to " << b`.

The program around them is written for you. For each bus it reads the start and the end, writes the line into a string stream first, and then prints it with the minutes of the trip.

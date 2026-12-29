Write `operator>>` and `operator<<` for `struct BusTime { int hour; int minute; };`, which holds a time written as `HH:MM` (two digits, a colon, two digits).

- `in >> t` reads one time such as `07:05` from the stream `in` into `t`.
- `out << t` writes `t` to the stream `out` in the same form.
- Both must allow a chain such as `in >> a >> b` and `out << a << " to " << b`.

The program is written: for each bus it reads the start and end, writes the line into a string stream first, then prints it with the minutes of the trip.

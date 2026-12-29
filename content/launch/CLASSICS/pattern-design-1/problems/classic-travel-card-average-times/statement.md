Record metro card taps and report the average ride time from one station to another.

A rider taps the card when entering a station, and again when leaving a station. Each tap notes the card number, the station and the time in seconds.

Write:

- `checkIn(card, station, t)`
- `checkOut(card, station, t)`
- `average(from, to)`

(in Python and C: `check_in`, `check_out`, `average`).

**For every average question, give the average time of all finished rides that started at the first station and ended at the second.** A ride from `a` to `b` does not count for `b` to `a`. A rider who has not left yet does not count.

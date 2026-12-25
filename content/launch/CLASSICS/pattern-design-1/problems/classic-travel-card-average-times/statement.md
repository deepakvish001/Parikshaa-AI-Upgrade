The city metro gives every rider a travel card. The rider taps the card when entering a station, and taps it again when leaving a station. Each tap notes the card number, the station and the time in seconds. The control room often asks how long the ride from one station to another takes on average.

**For every such question, give the average time of all finished rides that started at the first station and ended at the second.** A ride from `a` to `b` does not count for `b` to `a`. A rider who has not left yet does not count.

Write `checkIn(card, station, t)`, `checkOut(card, station, t)` and `average(from, to)` (in Python and C: `check_in`, `check_out`, `average`).

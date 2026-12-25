An airline plans the departure minutes of `n` flights. Flight `i` cannot leave before minute `ready_i` and must not leave after minute `last_i`. There are also `m` rules between two flights `u` and `v`:

- type `1 u v d`: `v` leaves **at least** `d` minutes after `u`;
- type `2 u v d`: `v` leaves **at most** `d` minutes after `u`.

In a type 2 rule, `v` may also leave before `u`. Times are whole minutes.

**Give every flight its earliest departure minute so that all windows and rules hold.** The rules may contradict each other or the windows: if no plan satisfies all of them, print `NO`. When a plan exists, there is one plan in which every flight is at its earliest at the same time.

Write the function `departureTimes(n, ready, last, rules)` (in Python and C: `departure_times`).

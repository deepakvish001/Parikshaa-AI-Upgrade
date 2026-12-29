**Give each of `n` flights its earliest departure minute so that all time windows and rules hold.** Times are whole minutes.

- Flight `i` cannot leave before minute `ready_i` and must not leave after minute `last_i`.
- There are `m` rules between two flights `u` and `v`:
  - type `1 u v d`: `v` leaves **at least** `d` minutes after `u`;
  - type `2 u v d`: `v` leaves **at most** `d` minutes after `u`. Here `v` may also leave before `u`.

The rules may contradict each other or the windows. If no plan satisfies all of them, print `NO`. When a plan exists, there is one plan in which every flight is at its earliest at the same time.

Write `departureTimes(n, ready, last, rules)` (in Python and C: `departure_times`).

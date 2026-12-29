**Give each of `n` boats a departure hour that keeps every window and every rule, or report that there is no such choice.** Any valid choice is accepted.

- Boat `i` may leave at any whole hour `t[i]` with `lo[i] ≤ t[i] ≤ hi[i]`. All hours lie between `1` and `K`.
- There are `m` rules, each about two different boats `u` and `v` and a number `s`:
  - type `1`: `t[u] + t[v] ≤ s` (the two hours added are at most `s`);
  - type `2`: `t[u] + t[v] ≥ s` (the two hours added are at least `s`);
  - type `3`: `t[u] - t[v] ≥ s` (boat `u` leaves at least `s` hours after boat `v`; `s` may be negative or zero).

Write the function `departures(n, K, windows, rules)` that returns the list of hours, or an empty list.

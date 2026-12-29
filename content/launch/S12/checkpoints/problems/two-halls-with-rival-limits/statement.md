**Seat every member in hall `A` or hall `B` so that everyone's limit is kept.** With these limits this is always possible. Print any correct seating.

- There are `n` members and `m` rivalries. Each rivalry is between two different members.
- If member `i` is seated in hall `A`, they accept **at most `a_i` rivals in hall `A`**. If seated in hall `B`, at most `b_i` rivals in hall `B`.
- It is promised that `a_i + b_i ≥ r_i − 1`, where `r_i` is the number of rivals of member `i`.
- A hall may stay empty.

Write the function `splitHalls(n, a, b, edges)` (in Python and C: `split_halls`) that returns the seating as a string of `A` and `B`.

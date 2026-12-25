A state assembly sits in two halls, `A` and `B`. It has `n` members and `m` rivalries; each rivalry is between two different members.

Member `i` gave two limits. If seated in hall `A`, they accept **at most `a_i` rivals in hall `A`**. If seated in hall `B`, they accept at most `b_i` rivals in hall `B`. Every member was a little reasonable: `a_i + b_i ≥ r_i − 1`, where `r_i` is the number of rivals of member `i`.

**Seat every member in one of the halls so that everyone's limit is kept.** With these limits this is always possible. A hall may stay empty. Print any correct seating.

Write the function `splitHalls(n, a, b, edges)` (in Python and C: `split_halls`) that returns the seating as a string of `A` and `B`.

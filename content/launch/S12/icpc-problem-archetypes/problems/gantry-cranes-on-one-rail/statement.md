**Carry out `q` commands on `n` cranes on a rail from position `0` to position `L`. Print the answer of every command of type 2.**

- Crane `1` is the leftmost and crane `n` the rightmost, and they can never pass each other.
- Two neighbouring cranes must always be **at least `g` apart**. Crane `i` starts at position `p[i]`.

The commands:

- `1 i x`: crane `i` moves towards position `x`. Every crane in the way is **pushed** ahead, only as far as needed to keep the gap `g`, and it pushes the next one in the same way. No crane may leave the rail. So if `x` would force some crane off the rail, crane `i` stops at the closest position to `x` where all cranes still fit.
- `2 i`: report the **total distance crane `i` has travelled** so far, whether driven or pushed.

Cranes stay where they end up.

Write the function `railCranes(g, L, positions, commands)` (in Python and C: `rail_cranes`).

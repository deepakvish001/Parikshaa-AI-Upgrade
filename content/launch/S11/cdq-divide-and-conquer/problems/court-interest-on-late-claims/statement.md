The record room of a district court keeps a register of money claims. It gets `q` entries, one after another. There are two kinds:

- `1 d c w`: a claim is registered. Its money fell due on day `d`, it belongs to court number `c`, and it earns `w` rupees of interest for every full day after day `d`. Claims often reach the register late, so `d` can be in any order.
- `2 D L R`: the clerk asks for the total interest, up to day `D`, of all claims **registered before this entry** whose court number is between `L` and `R` (both included).

A claim with `d ≤ D` has earned `w × (D − d)` rupees by day `D`. A claim with `d > D` has earned nothing.

**Answer every question of the second kind.** Write the function `interestDue(entries)` (in Python and C: `interest_due`) that returns the answers in order.

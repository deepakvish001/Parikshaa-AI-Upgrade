Find the best voyage from port `1` to port `n`, and how many voyages are that good.

- There are `n` ports and `m` one-way lanes. Lane `j` goes from `u[j]` to `v[j]` and earns `gold[j]` coins, which can be negative.
- A ship can **never return to a port it has left**: there is no cycle.
- Best means the **most total coins**, and among those, the **fewest lanes**.
- Two voyages differ if they use a different list of lanes. Two lanes between the same ports are different lanes.

**Return the total, the number of lanes, and the number of voyages with both, modulo `1000000007`.** If port `n` cannot be reached, print `NO`.

Write the function `bestVoyages(n, lanes)` (in Python and C: `best_voyages`) that returns the three numbers.

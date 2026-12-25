There are `n` ports and `m` one-way sea lanes. Lane `j` goes from port `u[j]` to port `v[j]` and earns `gold[j]` coins, which can be negative when the toll is higher than the trade. The currents are such that a ship can **never return to a port it has left**: the lanes contain no cycle.

A voyage starts at port `1`, follows lanes and ends at port `n`. The captain wants the **most total coins**. Among voyages with the most coins, he wants the **fewest lanes**.

**Find that total, that number of lanes, and how many voyages have both, modulo `1000000007`.** Two voyages differ if they use a different list of lanes; two lanes between the same ports are different lanes. If port `n` cannot be reached, print `NO`.

Write the function `bestVoyages(n, lanes)` (in Python and C: `best_voyages`) that returns the three numbers.

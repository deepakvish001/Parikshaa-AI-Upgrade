A power grid has `n` substations and `m` one-way lines. Substation `1` is the power plant. Sending a block of power over a line has a cost, which is negative when the line carries a subsidy. A route may use any line any number of times, and its cost is the sum over its lines.

Each substation falls in exactly one group:

- **dark**: no route from the plant reaches it;
- **broken**: it can be reached, and for every number `X` there is a route to it that costs less than `X`;
- **priced**: it can be reached and has a cheapest route.

**Print the number of dark, broken and priced substations, and the sum of the cheapest costs of all priced ones.**

Write the function `gridReport(n, lines)` (in Python and C: `grid_report`) that returns these four numbers.

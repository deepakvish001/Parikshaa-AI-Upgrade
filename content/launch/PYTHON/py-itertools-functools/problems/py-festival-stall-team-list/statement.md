A festival stall needs a team of exactly `k` volunteers. There are `n` volunteers, and each asks for a fixed snack allowance. The total allowance of the team must be **at most** `budget`.

**Write the function `affordable_teams(volunteers, k, budget)`.** `volunteers` is a list of `(name, cost)` tuples in the order they registered. Return a list of all allowed teams. Each team is a tuple of names, and inside a team the names keep the registration order.

Teams are listed in this order: compare the registration positions of the first member, then of the second, and so on; smaller positions come first. The same set of people is listed once.

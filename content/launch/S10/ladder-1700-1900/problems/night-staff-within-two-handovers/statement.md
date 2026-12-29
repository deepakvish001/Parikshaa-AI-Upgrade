Choose towers to staff so that every tower is within two hand-overs of a staffed one, at the smallest cost.

There are `n` towers. Tower `i` hands its planes on to tower `nxt[i]` (it can be itself). Staffing tower `i` costs `cost[i]`.

A tower is **safe** if the tower itself, `nxt[i]`, or `nxt[nxt[i]]` has staff.

**Every tower must be safe. Return the smallest total cost.**

Write the function `cheapestStaff(n, nxt, cost)` (in Python and C: `cheapest_staff`).

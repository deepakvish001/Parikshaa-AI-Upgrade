There are `n` control towers. Tower `i` hands its planes on to tower `nxt[i]` (it can be itself).

At night only some towers get staff. Staffing tower `i` costs `cost[i]`. A tower is **safe** if a staffed tower is within two hand-overs from it: the tower itself, `nxt[i]`, or `nxt[nxt[i]]` has staff.

**Choose towers to staff so that every tower is safe and the total cost is as small as possible. Print that cost.**

Write the function `cheapestStaff(n, nxt, cost)` (in Python and C: `cheapest_staff`) that returns the smallest total cost.

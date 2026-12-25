Rocks have blocked all `n` tunnels on a hill road. You can hire from `m` clearing crews. Crew `j` charges `fee` rupees for one day and has a list of tunnels that it works on.

When you hire a crew, it goes to **one tunnel of its list, chosen at random**, each with the same chance, and clears it. The crew does not check first: if that tunnel is already clear, the day is wasted and you still pay. Each evening you see which tunnels are clear, and then you choose the crew for the next day. You may hire the same crew again and again.

**Find the smallest possible expected total fee until every tunnel is clear**, when you choose the crews as well as possible.

Write the function `cheapestClearing(n, crews)` (in Python and C: `cheapest_clearing`) that returns it. Return `-1` if some tunnel is on no crew's list.

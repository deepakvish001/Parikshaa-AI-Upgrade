Find the smallest expected total fee to clear all `n` blocked tunnels.

- There are `m` crews. Crew `j` charges `fee` rupees per day and has a list of tunnels it works on.
- A hired crew goes to **one tunnel of its list, chosen at random** with equal chance, and clears it.
- The crew does not check first: if that tunnel is already clear, the day is wasted and you still pay.
- Each evening you see which tunnels are clear, then choose the next day's crew. A crew may be hired again and again.

**Find the smallest expected total fee until every tunnel is clear**, choosing crews in the best way.

Write the function `cheapestClearing(n, crews)` (in Python and C: `cheapest_clearing`) that returns it. Return `-1` if some tunnel is on no crew's list.

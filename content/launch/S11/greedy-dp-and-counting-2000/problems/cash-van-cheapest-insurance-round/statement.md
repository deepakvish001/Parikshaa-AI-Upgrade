ATM `i` needs `a[i]` lakh rupees, and serving it takes `t[i]` minutes. Choose a set of ATMs needing **at least `goal` lakh in total**, and the order to serve them.

At minute `0` the van is loaded with exactly the money of the chosen ATMs. Insurance costs `1` rupee per lakh on board per minute, so an ATM finished at minute `f` adds `a[i] · f` to the premium.

**Find the smallest possible premium.** An ATM is either served fully or not chosen at all.

Write the function `cheapestPremium(goal, a, t)` (in Python and C: `cheapest_premium`).

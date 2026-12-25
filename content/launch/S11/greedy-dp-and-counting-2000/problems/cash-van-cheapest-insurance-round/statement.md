A cash van serves ATMs. ATM `i` needs `a[i]` lakh rupees, and serving it takes `t[i]` minutes. The bank must choose a set of ATMs that need **at least `goal` lakh in total**, and the order to serve them.

At minute `0` the van is loaded with exactly the money of the chosen ATMs. The insurance costs `1` rupee for each lakh on board for each minute. So an ATM that is finished at minute `f` adds `a[i] · f` to the premium.

**Find the smallest possible premium.** An ATM is either served fully or not chosen at all.

Write the function `cheapestPremium(goal, a, t)` (in Python and C: `cheapest_premium`).

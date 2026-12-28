Before a travel desk's helper answers, its message passes through guards: small checks for card numbers, bad links, prices that cannot be right. The checks run one after another. As soon as one check stops the message, the rest are **not run and cost nothing**.

The checks belong to teams. Check $i$ of a team costs `cost[i]` milliseconds and stops a message with chance `stop[i]`, whatever the other checks do. So the average time of one order $1, 2, 3, \dots$ of all checks is

$$c_1 + (1 - s_1)\, c_2 + (1 - s_1)(1 - s_2)\, c_3 + \dots$$

where $c$ is the cost and $s$ the chance to stop.

You may choose the order, with two rules:

- Inside a team the checks keep the order in which they are given, since each one uses what the one before it found.
- If the team is `tight`, its checks run directly one after another, with no check of another team between them. If it is not, checks of other teams may come in between.

There is one more number per check, `catch[i]`: the chance that it stops a real attack, again independent of the other checks. Attacks are so rare that they do not count in the average time.

**Write `cheapest_round(teams)`.** `teams` is a list; each team is a tuple `(tight, cost, stop, catch)` of a boolean and three 1-D float arrays of the same length. Return two numbers: the **smallest average time** over all orders that keep the rules, and how many out of one million attacks pass **all** checks on average. Do not change the inputs.

There can be 50,000 checks, in one team or in many.

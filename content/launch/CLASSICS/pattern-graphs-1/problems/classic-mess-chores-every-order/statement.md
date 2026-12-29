Print every order of `n` chores that follows all the "before" rules. The chores are numbered `1` to `n` and are done one at a time, each exactly once. There are `m` rules; a rule `a b` says that chore `a` must be done before chore `b`.

**Print every valid order, in dictionary order.** Compare two orders by their first place where they differ: the order with the smaller chore number there comes first.

The same rule may be written more than once. If the rules make a circle, no order works.

Write the function `allOrders(n, rules)` (in Python: `all_orders`) that returns the list of orders in dictionary order. In C the function writes the orders one after another into an array and returns how many there are.

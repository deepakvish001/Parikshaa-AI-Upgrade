A tea factory stands at place `1`. The other places `2..n` are collection points. From every collection point `i` exactly one road leads on, to place `parent[i]`, and all leaves travel over these roads to the factory.

Each place `i` has `stock[i]` kg of its own leaves. The factory makes `price[i]` rupees from each kg of them, and any whole number of kg from `0` to `stock[i]` may be sent. Every kg that travels over the road from place `i` to place `parent[i]` costs `toll[i]` rupees. Because of contracts this road must carry at least `low[i]` and at most `high[i]` kg in total. That includes the leaves of place `i` and all leaves that reach it from other places. Every kg that is sent goes all the way to the factory.

**Find the largest possible profit: what the factory makes minus all tolls.** It may be negative. If the contracts cannot all be kept, print `IMPOSSIBLE`.

Write the function `leafProfit(n, stock, price, parent, toll, low, high)` (in Python and C: `leaf_profit`) that returns the profit or a mark for impossible.

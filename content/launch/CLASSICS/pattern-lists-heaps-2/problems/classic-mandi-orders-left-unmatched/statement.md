Match buy and sell orders as they arrive, and report how much is left waiting. There are `n` orders, one by one. Order `i` is a **buy** (`B`) or a **sell** (`S`), with a price per kilo and a number of kilos.

- A new buy order is matched with the waiting sell order of the **lowest** price, if that price is at most the buyer's price.
- A new sell order is matched with the waiting buy order of the **highest** price, if that price is at least the seller's price.

A match trades as many kilos as both sides have. The new order keeps matching while it has kilos left and such an order exists. Kilos still left then wait.

**After all orders, find the total number of kilos that are still waiting, buy and sell together.**

Write the function `unmatchedKilos(kind, price, kilos)` (in Python and C: `unmatched_kilos`) that returns this total.

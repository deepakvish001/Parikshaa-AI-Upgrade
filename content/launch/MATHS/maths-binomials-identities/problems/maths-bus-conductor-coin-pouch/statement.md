On a village bus, a ticket costs 10 rupees. `a` passengers will pay with one 10 rupee coin each, and `b` passengers will pay with a 20 rupee note each. A passenger with a note must get one 10 rupee coin back.

The conductor's pouch holds **at most `d`** 10 rupee coins and starts with `c` of them. Passengers come one by one. A coin payer is served only if the pouch is not full (the coin goes in). A note payer is served only if the pouch is not empty (one coin goes out). The notes go to another pocket.

**Count the orders of the passengers in which everybody is served.** Passengers who pay the same way look alike, so an order is just a line of coins and notes. Print the count modulo `1000000007`.

Write the function `countQueues(a, b, c, d)` (in Python and C: `count_queues`) that returns this count.

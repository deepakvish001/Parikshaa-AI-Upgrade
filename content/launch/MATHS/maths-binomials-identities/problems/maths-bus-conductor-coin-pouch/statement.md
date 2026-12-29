**Count the orders of the passengers in which everybody is served**, modulo `1000000007`.

`a` passengers pay a 10 rupee ticket with one 10 rupee coin each, and `b` passengers pay with a 20 rupee note each and must get one 10 rupee coin back. The conductor's pouch holds **at most `d`** 10 rupee coins and starts with `c` of them.

- A coin payer is served only if the pouch is not full (the coin goes in).
- A note payer is served only if the pouch is not empty (one coin goes out). The notes go to another pocket.
- Passengers who pay the same way look alike, so an order is just a line of coins and notes.

Write the function `countQueues(a, b, c, d)` (in Python and C: `count_queues`) that returns this count.

The electricity board has `n` transformers, numbered `1` to `n`. Transformer `i` has exactly one outgoing signal line, to transformer `to[i]` (it may be `i` itself).

To test the network, an engineer may start a **test pulse** at any transformer. Starting a pulse at transformer `i` costs `cost[i]` rupees. The pulse tests `i`, then `to[i]`, then `to[to[i]]`, and keeps moving for ever. You may start any number of pulses.

**Choose the start points so that every transformer is tested and the total cost is as small as possible. Report how many pulses you start and the total cost.**

Write the function `cheapestPulses(n, to, cost)` (in Python and C: `cheapest_pulses`) that returns these two numbers.

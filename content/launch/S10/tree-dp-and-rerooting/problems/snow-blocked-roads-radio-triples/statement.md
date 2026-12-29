There are `n` villages. For every `i ≥ 2` one road joins village `i` to an older village `par[i]`, which has a smaller number. So with all roads open there is exactly one route between any two villages. Village `i` has `people[i]` people.

Some roads may be blocked. The villages then fall into **groups**: two villages are in the same group if they can still reach each other. A group with `P` people has `P³` possible calls (a caller, a relay and a listener from that group; one person may take more than one role).

A **snowfall pattern** says for every road whether it is blocked. There are `2^(n-1)` patterns.

**Add the number of possible calls of every group, over all snowfall patterns.** Print the total modulo `1000000007`.

Write the function `totalRadioCalls(n, people, par)` (in Python and C: `total_radio_calls`).

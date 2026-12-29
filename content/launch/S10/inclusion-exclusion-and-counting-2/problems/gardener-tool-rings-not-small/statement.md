Count the ways to hand out `n` tools so that every ring of swaps has at least `L` people.

`n` gardeners each bring one different tool. Every gardener takes home exactly one tool, and every tool goes to exactly one gardener.

Start at any gardener, go to the owner of the tool they took, then to the owner of the tool that person took, and so on, until you come back. The gardeners visited form a **ring**. A gardener who took their own tool is a ring of size 1.

**Every ring must have at least `L` gardeners. Return the number of ways,** modulo `1000000007`.

Write the function `countSwaps(n, L)` (in Python and C: `count_swaps`).

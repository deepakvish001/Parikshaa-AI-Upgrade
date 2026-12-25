`n` gardeners each bring one different tool. For a change, every gardener takes home exactly one tool, and every tool goes to exactly one gardener.

Follow the swaps: start at any gardener, go to the owner of the tool he took, then to the owner of the tool that person took, and so on. You come back to the start. The gardeners you visit form a **ring**. A gardener who took his own tool is a ring of size 1.

The head gardener wants the mixing to be real: **every ring must have at least `L` gardeners.**

**Count the ways to hand out the tools,** modulo `1000000007`.

Write the function `countSwaps(n, L)` (in Python and C: `count_swaps`) that returns this count.

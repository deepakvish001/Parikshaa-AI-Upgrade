**Find the fewest patrols that can remain in the row, and the largest size that any single patrol can ever reach in any way of joining.** The two numbers may come from different ways of joining.

- `n` patrols stand in a row. Patrol `i` has `a_i` scouts.
- Two patrols that stand **next to each other** may join. They become one patrol, in the same place, with the sum of their scouts.
- They may join only when the larger of the two is **at most twice** the smaller one.
- You may join as often as you like, in any order, or not at all.

Write the function `fewestPatrols(a)` (in Python and C: `fewest_patrols`) that returns them.

At the closing parade, `n` patrols of scouts stand in one row. Patrol `i` has `a_i` scouts.

The camp chief may ask two patrols that stand **next to each other** to join. They become one patrol, in the same place, with the sum of their scouts. The camp rule allows it only when the larger of the two is **at most twice** the smaller one. The chief may join as often as he likes, in any order, or not at all.

**Find two numbers:**

- the fewest patrols that can remain in the row;
- the largest size that any single patrol can ever reach, in any way of joining.

The two numbers may come from different ways of joining.

Write the function `fewestPatrols(a)` (in Python and C: `fewest_patrols`) that returns them.

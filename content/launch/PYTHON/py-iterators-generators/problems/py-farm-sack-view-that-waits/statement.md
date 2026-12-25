A farm keeps the weights of its sacks in a list `sacks`, in the order they were filled. A buyer looks at them one at a time, and only wants a sack of at least `box[0]` kg.

**Write `view(sacks, box)`.** It returns a generator that gives, in list order, each sack that is heavy enough **at the moment it is looked at**. It must not copy the list and must not choose sacks before they are asked for.

The program around it is written for you. It calls `view` once, then runs these commands:

- `next`: ask the generator for one sack and print its weight, or `-1` if it has none to give.
- `add w`: append a sack of `w` kg to the same list.
- `limit x`: set `box[0]` to `x`.

A generator that has once run out stays finished, even if sacks are added later.

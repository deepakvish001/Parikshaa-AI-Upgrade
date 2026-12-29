Under updates, find the level that comes out after a signal passes boxes `l` to `r`.

There are `n` boxes in a row. Box `i` has a shift `a[i]` and a floor `b[i]`. A level `v` entering it first becomes `v + a[i]`, and is raised to `b[i]` if below it. So the output is `max(v + a[i], b[i])`.

There are `q` events, in order:

- `1 i x y`: box `i` gets shift `x` and floor `y`.
- `2 l r v`: a signal of level `v` passes boxes `l, l+1, ..., r` in this order. **Print the level that comes out of box `r`.**

A question changes no box. Write the function `outputLevels(shift, floor, events)` (in Python and C: `output_levels`; in code the floors are called `base`) that returns the answers of the type 2 events.

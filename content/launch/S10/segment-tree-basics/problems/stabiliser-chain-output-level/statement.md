A feeder line has `n` boxes in a row. Box `i` has two settings: a shift `a[i]` and a floor `b[i]`. A signal of level `v` that enters the box first becomes `v + a[i]`. If that is below `b[i]`, the box raises it to `b[i]`. So the level that comes out is `max(v + a[i], b[i])`.

You get `q` events, in order:

- `1 i x y`: box `i` gets shift `x` and floor `y`.
- `2 l r v`: a signal of level `v` enters box `l` and passes through boxes `l, l+1, ..., r` in this order. **Print the level that comes out of box `r`.**

A question does not change any box. Write the function `outputLevels(shift, floor, events)` (in Python and C: `output_levels`; in code the floors are called `base`) that returns the answers of the type 2 events.

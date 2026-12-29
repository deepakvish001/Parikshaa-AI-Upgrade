A lamp hung above `(x, y)` lights a round disc with centre `(x, y)` whose rim passes **exactly through the pillar** at `(0, 0)`. A point on the rim counts as lit.

There are `n` events, numbered from 1, in order:

- `+ x y`: a new lamp is hung above `(x, y)`.
- `- i`: the lamp hung at event `i` is taken down. It is still hanging just before this.
- `? x y`: a stall is wanted at the point `(x, y)`.

**For every `?` event, say whether the point is lit by at least one lamp hanging at that moment.**

Write the function `lampAnswers(kind, x, y)` (in Python and C: `lamp_answers`). Event `i + 1` has the character `kind[i]`. For `+` and `?`, `x[i]` and `y[i]` are the point. For `-`, `x[i]` is the event number of the lamp and `y[i]` is 0. Return one character per `?` event, in order: `1` for lit, `0` for dark.

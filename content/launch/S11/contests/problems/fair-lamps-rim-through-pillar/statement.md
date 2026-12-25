A jewellery fair is lit by hanging lamps around one central pillar at the point `(0, 0)`. A lamp hung above the point `(x, y)` lights a round disc on the ground. The centre of the disc is `(x, y)`, and the rim of the disc passes **exactly through the pillar**. So lamps farther from the pillar light bigger discs. A point on the rim counts as lit.

The fair's evening has `n` events, numbered from 1, in order:

- `+ x y`: a new lamp is hung above `(x, y)`.
- `- i`: the lamp that was hung at event `i` is taken down. It is still hanging just before this.
- `? x y`: a jeweller wants to put a stall at the point `(x, y)`.

**For every `?` event, say whether the point is lit by at least one lamp that is hanging at that moment.**

Write the function `lampAnswers(kind, x, y)` (in Python and C: `lamp_answers`). Event `i + 1` has the character `kind[i]`. For `+` and `?`, `x[i]` and `y[i]` are the point. For `-`, `x[i]` is the event number of the lamp and `y[i]` is 0. Return one character per `?` event, in order: `1` for lit, `0` for dark.

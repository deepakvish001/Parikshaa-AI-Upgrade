**Write the filters of a photo album: `And`, `Or`, `Not`, and a `FilterReader` that turns a search text into one filter.**

A `Photo` is given; `has(tag)` is true or false. The interface `Filter` is given too:

- `matches(photo)`: true or false.
- `show()`: the filter as text.
- `strength()`: how tightly its text holds together. A tag has `4`, `Not` has `3`, `And` has `2`, `Or` has `1`.

Write:

- `And(left, right)`, `Or(left, right)` and `Not(inner)`. They take any filters, also ones you have never seen.
- `FilterReader()` with `read(text)`: returns the filter for the text.

A text holds tags, `and`, `or`, `not`, `(` and `)`, with single spaces between them. `not` goes before `and`, and `and` goes before `or`: `a or not b and c` means `a or ( ( not b ) and c )`. Every text is correct.

`show()` writes `x and y`, `x or y` and `not x`, where `x` and `y` are the texts of the parts. **A part is put in brackets, `( x )`, only when its `strength()` is below that of the filter it stands in.** So `( a and ( b and c ) )` is shown as `a and b and c`.

The program around your classes has a filter of its own, `Xor`, with the strength `0`. It puts it into your `And`, `Or` and `Not`.

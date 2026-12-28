A courier office reads the address on each parcel with a tagging model. The label is cut into small **pieces**, and the model writes one tag under every piece. A piece that begins with `##` is glued to the piece before it: `ram ##pur road` is the two words `rampur` and `road`.

The tags are `O` (nothing), `B-X` (a part of type `X` begins here) and `I-X` (the part of type `X` goes on). Your job is to turn them into **spans**, each with a type.

Read the tags from left to right:

- `B-X` always opens a new span of type `X`.
- `I-X` makes the span longer if the piece **just before it** is in a span of type `X`. In every other case (the first piece, after `O`, after another type) it opens a new span of type `X`, as if it were `B-X`.
- `O` belongs to no span.

Then go from pieces to whole words. A span gets every word in which it has **at least one piece**. If two spans want the same word, the **earlier** span keeps it and the later one loses that word. A span left with no word is dropped.

**Write `read_label(pieces, tags)`.** Both are lists of strings of the same length. Return a list of `(type, first, last, text)` from left to right: `first` and `last` are the numbers of its first and last word (words are counted from 0, `last` is included), and `text` is its words joined by one space, without the `##` marks.

The program around your function reads the cases and prints the results.

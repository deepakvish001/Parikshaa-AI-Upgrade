A pathology lab writes every opened report into an audit book, a plain file. An auditor asks: "How do I know that nobody has changed a line since?" Each line is therefore tied to the one before it.

A line has `n` (its number), `body` (a dict: who, what, when), `digest`, `prev` and `seal`. When a line is written,

- its `digest` is `digest_of(body)`;
- its `prev` is the `seal` of the line before it; for line 1 it is `start`;
- its `seal` is `seal_of(prev, n, digest)`.

Both functions are given to you. They hold no secret, so somebody who can write into the file can also work out new seals for every line after his change. That is why the head of the lab prints the last `n` and `seal` on a **paper slip** now and then.

Sometimes a patient may ask that a line about them is emptied. Then its `body` becomes `None`, its other parts stay, and its `n` goes on the list `emptied`.

**Write `check_book(lines, slips, emptied, start, digest_of, seal_of)`.** The lines stand in the order of the file, `n` always growing. The slips are sorted by `n`. `emptied` is a set. Return a dict:

**`findings`**: pairs `[n, kind]`, line after line, and for one line in this order:

- `"gap"`: `n` is not one more than the `n` of the line before in the file; for the first line, `n` is not 1.
- `"loose"`: `prev` is not the `seal` that **is written** in the line before; for the first line, not `start`.
- `"seal"`: the line's own `prev`, `n` and `digest` do not give its `seal`.
- `"body"`: there is a body, and it does not give the `digest`.
- `"empty"`: the body is `None`, but `n` is not in `emptied`.

**`window`**: a slip *agrees* when the book has a line with its `n` and that line's `seal` is the one on the paper. If all slips agree, `window` is `None`. Otherwise it is `[a, b]`: `b` is the `n` of the first slip that does not agree, and `a` is one more than the `n` of the slip before it, or 1. Somewhere in there the book was rewritten.

**`proven`**: how far the auditor can trust the book: the `n` of the last slip for which this slip and all slips before it agree, and no finding stands at a line up to its `n`. If there is none, 0.

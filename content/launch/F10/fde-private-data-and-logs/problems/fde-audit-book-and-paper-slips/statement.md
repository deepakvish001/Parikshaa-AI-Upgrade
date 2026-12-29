Check an audit book whose lines are chained to each other, and say how far it can be trusted.

A pathology lab writes every opened report into this file. An auditor asks if anybody has changed a line since.

**Write `check_book(lines, slips, emptied, start, digest_of, seal_of)`.**

- `lines`: in file order, `n` always growing. Each has `n` (its number), `body` (a dict), `digest`, `prev`, `seal`.
- `slips`: **paper slips**, sorted by `n`. Each has the last `n` and `seal` of the book when it was printed.
- `emptied`: the set of `n` whose `body` a patient had emptied. It is `None` then; the other parts stay.

In an honest line

- `digest` is `digest_of(body)`;
- `prev` is the `seal` of the line before, or `start` for line 1;
- `seal` is `seal_of(prev, n, digest)`.

These functions hold no secret: a cheat can also make new seals for all later lines.

**Return a dict:**

**`findings`**: pairs `[n, kind]`, line after line, for one line in this order:

- `"gap"`: `n` is not one more than the line before in the file (for the first line: not 1).
- `"loose"`: `prev` is not the `seal` **written** in the line before (for the first line: not `start`).
- `"seal"`: the line's own `prev`, `n` and `digest` do not give its `seal`.
- `"body"`: there is a body, and it does not give the `digest`.
- `"empty"`: the body is `None`, but `n` is not in `emptied`.

**`window`**: a slip *agrees* when the book has a line with its `n` and `seal`. If all agree, `None`. Otherwise `[a, b]`: `b` is the `n` of the first slip that does not agree, `a` is one more than the `n` of the slip before it, or 1.

**`proven`**: the `n` of the last slip for which it and all slips before it agree, and no line up to its `n` has a finding. If there is none, 0.

Run a backward pass, but stop if a value it needs was changed **in place** after it was saved. Every sheet has a **stamp**: a counter starting at 0 that goes up by 1 with every in-place change.

A tape makes the sheets, numbered from 0 (all hold `n` numbers):

- `leaf` with its numbers, `add i j`, `mul i j`, `tanh i`, `exp i`: each makes one new sheet, cell by cell.
- `nudge i c`: adds `c` to every cell of sheet `i` in place. It makes **no** new sheet and gets no number. The slopes need no change for it (adding a constant has slope 1).

What an op keeps for its push, as it is when the op runs:

- `add` keeps nothing.
- `mul i j` keeps both inputs: `i` gets slope times value of `j`, `j` gets slope times value of `i`.
- `tanh` and `exp` keep their **own result** $y$: the input gets slope times $1 - y^2$, or slope times $y$.

**Write `settle_or_stop(n, tape)`.** Start from the last sheet made, with slope 1 in every cell. Only sheets that it depends on take part. Push in falling order of sheet numbers. Before each push, compare the stamps of what it kept with the stamps now. At the first difference stop and return `("stale", k, i)`: sheet `k` was about to push and the sheet it needs, `i`, was changed (for `mul`, if both were changed, the first input). A nudge counts even if it adds 0 or a later one takes it back. If nothing is stale, return the list of the slopes of all leaves, in tape order; a leaf that takes no part has slopes 0.

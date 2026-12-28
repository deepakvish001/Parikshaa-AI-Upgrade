To save memory, someone changes a page of the accounts book **in place**. If an operation still needs the old numbers on the way back, all slopes after it are silently wrong. So every sheet gets a **stamp**: a counter that starts at 0 and goes up by 1 with every change in place.

A tape makes the sheets, numbered from 0 (all hold `n` numbers):

- `leaf` with its numbers, `add i j`, `mul i j`, `tanh i`, `exp i`: each makes one new sheet, cell by cell.
- `nudge i c`: adds the number `c` to every cell of sheet `i` in place. It makes **no** new sheet and gets no number. The slopes themselves need no change for it, because adding a constant has slope 1.

What an operation keeps for its push, as it is at the moment when the operation runs:

- `add` keeps nothing.
- `mul i j` keeps both inputs: input `i` gets slope times value of `j`, input `j` gets slope times value of `i`.
- `tanh` and `exp` keep their **own result** $y$: the input gets slope times $1 - y^2$, or slope times $y$.

**Write `settle_or_stop(n, tape)`.** Settle from the last sheet made, with slope 1 in every cell. Only sheets that the last one is made from take part. Push in falling order of the sheet numbers. Before each push, compare the stamps of what it kept with the stamps now. At the first difference stop and return `("stale", k, i)`: sheet `k` was about to push and the page it needs, sheet `i`, was changed (for `mul`, if both were changed, the first input). A nudge counts even if it adds 0 or a later one takes it back. If nothing is stale, return the list of the slopes of all leaves, in the order of the tape; a leaf that takes no part has slopes 0.

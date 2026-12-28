Training needs far more memory than answering, because the way back needs numbers from the way out. Work out the bill for a recorded program, a **tape**, counting how many numbers are in memory.

Every line of the tape makes one new sheet. A `leaf` learns; `data` does not. An op's sheet **learns** if at least one sheet it is made from learns. An op gets a **push** only if its sheet learns and the last sheet is made from it, directly or through other sheets. What a push needs:

| op | result | the push needs |
|---|---|---|
| `add a b` | broadcast shape | nothing |
| `mul a b` | broadcast shape | value of `b` if `a` learns, value of `a` if `b` learns |
| `matmul a b` | (r, c) from (r, k) and (k, c) | the same as `mul` |
| `square a` | same shape | value of `a` |
| `tanh a`, `exp a` | same shape | its own result |
| `sum a` | one number | nothing |

**Memory rules.**

- All `leaf` and `data` sheets are in memory from the start and never leave.
- **Way out**, line by line: the result joins while its inputs are still there. After the line, every op result leaves that no later line uses and no push needs.
- **Turn:** if the last sheet learns, its slope joins, as large as the sheet.
- **Way back:** the pushes run from the last line to the first. The slopes of the inputs that learn join, unless they are there already. After the push, the op's own slope leaves, and so does every op result that no later push needs. Leaf slopes stay.

A sheet is in memory once, however many pushes need it. **Write `memory_bill(tape)`.** Each entry is `(op, inputs, shape)`: a tuple of earlier line numbers, and the shape, given only for `leaf` and `data` (else `None`). Return three things: the list of lines, rising, whose op results are in memory at the turn, before the first slope joins; the numbers those results hold; and the most numbers ever in memory at one moment.

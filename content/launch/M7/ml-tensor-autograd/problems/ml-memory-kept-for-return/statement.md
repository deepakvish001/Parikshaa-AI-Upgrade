Count how many numbers are in memory while a recorded program (a **tape**) runs forward and backward.

Every line makes one new sheet. A `leaf` learns; `data` does not. An op's sheet **learns** if at least one input learns. An op gets a **push** only if its sheet learns and the last sheet depends on it. What a push needs:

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
- **Forward**, line by line: the result joins while its inputs are still there. After the line, every op result leaves that no later line uses and no push needs.
- **Turn:** if the last sheet learns, its slope joins, as large as the sheet.
- **Backward:** the pushes run from last line to first. The slopes of the inputs that learn join, unless already there. After the push, the op's own slope leaves, and so does every op result that no later push needs. Leaf slopes stay.

A sheet is in memory once, however many pushes need it. **Write `memory_bill(tape)`.** Each entry is `(op, inputs, shape)`: a tuple of earlier line numbers, and the shape, given only for `leaf` and `data` (else `None`). Return three things: the rising list of lines whose op results are in memory at the turn, before the first slope joins; the numbers those results hold; and the most numbers ever in memory at once.

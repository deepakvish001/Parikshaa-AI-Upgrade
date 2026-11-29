`continue` skips **the rest of this round** only; the loop moves to the next round. In a `for` loop the update (`i++`) still runs.

Example 2 reads n sensor readings. A value of 0 or less is broken: it is counted, not added. For the readings `4 -2 7 0 -5 3`:

| x | good? | sum | skipped |
|---|---|---|---|
| 4 | yes | 4 | 0 |
| -2 | no, `continue` | 4 | 1 |
| 7 | yes | 11 | 1 |
| 0 | no, `continue` | 11 | 2 |
| -5 | no, `continue` | 11 | 3 |
| 3 | yes | 14 | 3 |

The output is `14 3`.

An `if` around the good part would also work. `continue` is handy when the bad case is short to test: check it first and `continue`, and the rest of the body stays flat. This early test is called a **guard**.

**Careful in a `while` loop:** there the update is a normal line in the body. If `continue` jumps over it, the loop never ends. Put the update **before** the `continue`, or use a `for` loop.

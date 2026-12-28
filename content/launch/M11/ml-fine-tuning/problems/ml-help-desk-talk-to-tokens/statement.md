A language model reads only one long row of numbers. A help desk talk has many turns, and each turn has a **role**: `system` (the rules of the desk), `customer` or `agent`. Special numbers, called marks, tell the model who is speaking.

| Mark | Number |
|---|---|
| start of the row | 0 |
| `system` speaks | 1 |
| `customer` speaks | 2 |
| `agent` speaks | 3 |
| end of a block | 4 |

Real words have ids from 10 up. Build the row like this:

1. The row begins with one start mark.
2. If the first turn is not a `system` turn, or there is no turn at all, put a system turn with the ids `default` in front.
3. Turns next to each other with the same role make **one block**. A block is the role's mark, then the ids of all its turns in order, then the end mark. A turn may have no ids; it still counts as a turn.
4. If `open_answer` is 1, the model must speak next, so the row has to stop inside an agent block. If the last block is the agent's, leave out its end mark. If it is not, close it as usual and add the agent's mark `3` at the very end.

**Write `talk_row(turns, default, open_answer)`.** `turns` is a list of pairs `(role, ids)`, where `ids` is a 1-D integer array; `default` is a 1-D integer array too. Return the row as a 1-D integer array. Do not change the inputs.

The program around your function reads the cases and prints the rows.

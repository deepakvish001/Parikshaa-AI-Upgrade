**Example 4: a debug print in action.** A school hall has `rows` rows of chairs and `perRow` chairs in each row. The program prints the number of seats. Suppose your answer was wrong and you wanted to see the values, so you added one debug line.

Follow the slider for input `12 8`. The debug line prints `DEBUG rows=12 perRow=8 seats=96` to the **error stream**. The output the judge checks stays exactly `96`. When the values look right, the bug is somewhere else; when one looks wrong, you have found where to look.

| After | rows | perRow | seats | output |
|---|---|---|---|---|
| read | 12 | 8 | – | – |
| `seats = rows * perRow` | 12 | 8 | 96 | – |
| debug line | 12 | 8 | 96 | – |
| print | 12 | 8 | 96 | `96` |

Last step, always: delete the debug line.

The **state** is everything you need to do the next step: freeze the process, write the state on paper, and you could carry on from that paper alone.

Every noun in the checklist that changes becomes a variable or an array:

| What changes | Store it as | Example |
|---|---|---|
| 1 number: time, score, position | a variable (64-bit if it can pass 2·10^9) | `minute`, `pos` |
| 1 value per person or place | an array | `taken[p]`, `forms[i]` |
| who waits, in order | a queue | students at a counter |
| a 2D board | `vector<string>` in C++, `char[][]` in Java | walls `#`, free cells `.` |
| a position on a board | row and column, plus move arrays | `dr`, `dc` |

3 habits keep the state honest:

- **One meaning per variable.** If `cnt` sometimes counts cars and sometimes places, it will be wrong somewhere.
- **Decide 0-based or 1-based once.** Statements count from 1. Either subtract 1 on reading and add 1 on printing, or make the array 1 cell bigger. Mixing both is the classic off-by-one bug.
- **Update in the right order.** If every cell of a grid changes at the same moment, compute the new values into a second grid. Writing into the same grid lets later cells see values already changed in this step.

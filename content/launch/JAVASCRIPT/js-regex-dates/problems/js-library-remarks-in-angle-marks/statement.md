**Write the function `remarks(line)`** that returns an array of all remarks written between `<<` and `>>`, in order, such as in `DBMS <<torn page>> ok <<late>>`.

Read a line from left to right. A remark starts after a `<<` and ends at the **first** `>>` that follows. The search for the next remark starts after that `>>`. A `<<` with no `>>` after it gives nothing. A remark may be empty, and it may contain a single `<` or `>`, or even another `<<`.

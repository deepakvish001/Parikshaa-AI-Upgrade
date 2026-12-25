In a library register the staff write remarks about a returned book between `<<` and `>>`, such as `DBMS <<torn page>> ok <<late>>`.

Read a line from left to right. A remark starts after a `<<` and ends at the **first** `>>` that follows. The search for the next remark starts after that `>>`. A `<<` with no `>>` after it gives nothing. A remark may be empty, and it may contain a single `<` or `>`, or even another `<<`.

**Write the function `remarks(line)`** that returns an array of all remarks in order.

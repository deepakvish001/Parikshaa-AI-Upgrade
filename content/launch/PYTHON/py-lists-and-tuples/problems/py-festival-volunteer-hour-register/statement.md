The festival office keeps a register of volunteers. Each record is a tuple `(name, team, hours)`. The office wants every old page to stay as it was, so a correction is made on a **new copy**.

**Write the function `add_hours(register, team, extra)`.** It returns a new list with the same records in the same order, except that every record of `team` has `extra` more hours. Every record in the result must be a tuple of three items. The list `register` that you are given **must not change**.

The program applies the corrections one after another, each on the copy made before it. After each it compares the old list with the new one. It prints `not a tuple` and stops if a record is not a tuple.

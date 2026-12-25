The record room of a court has an **urgent tray**. It is empty in the morning. Then `q` entries are made in the tray book, one after another. There are three kinds:

- `1 a b w`: a file is put in the tray. Its claim is `a` thousand rupees, it has been waiting for `b` days, and its urgency is `w`.
- `2 k`: the file that was put in by the `k`-th entry of kind `1` (counting from 1) is taken out. It never comes back.
- `3 A B`: a magistrate asks about the files that are **in the tray now**, have a claim of **at most** `A` and have been waiting for **at least** `B` days. What is the highest urgency among them, and **how many of them have that urgency**?

The numbers `b` are the ones written when the file is put in. They do not grow during the day.

**Answer every question of kind 3.** Write the function `urgentFiles(entries)` (in Python and C: `urgent_files`) that returns the pairs in order.

Join `k` library desk logs into one DataFrame and add the desk number to each row.

**Write the function `day_log(logs)`.** `logs` is a list of `k` DataFrames, the log of desk 1 first.

- Each frame has the columns `book_id`, `member`, and its own index starting at `0`.
- A desk that gave out nothing has an empty frame.

**Return one DataFrame** with the columns `desk`, `book_id`, `member`: all rows of desk 1 in their order, then all rows of desk 2, and so on. `desk` is the desk's number, from `1` to `k`. The index of the result must be `0, 1, 2, ...` with no number repeating.

The program prints the number of rows, then for every asked `p` the row or rows whose index is `p`, each as `desk book_id member`.

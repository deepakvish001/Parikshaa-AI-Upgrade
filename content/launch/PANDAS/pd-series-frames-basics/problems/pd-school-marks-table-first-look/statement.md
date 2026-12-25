The school office sends tables as CSV text. Before working on a table, the clerk wants a first look: its size, the kind of every column and its top rows.

**Write the function `first_look(df, k)`.** It returns three things:

1. the pair `(rows, columns)`;
2. a list with one word for each column, from left to right: `int` for whole numbers, `float` for decimal numbers, `text` for words;
3. a DataFrame with the first `k` rows. If the table has fewer than `k` rows, all of them.

The table `df` is already read with `read_csv`. The program prints your three answers, with decimal values written with two digits after the point.

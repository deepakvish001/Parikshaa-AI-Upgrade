Write the function template `printRow(ostream& out, const string& sep, const Ts&... items)`, which prints a row of any number of items.

- Write all the items into `out`, in order, with `sep` between neighbours (not before the first or after the last).
- Then write one newline `'\n'`. With no items write only the newline.
- Return, as an `int`, how many items you wrote.

The items can be any types that `<<` can print.

The program reads the rows, calls your template with different lists of types, and collects each row in a string stream before printing it.

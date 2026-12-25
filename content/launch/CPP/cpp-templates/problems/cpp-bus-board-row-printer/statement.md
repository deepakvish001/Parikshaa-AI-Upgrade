The board at a bus stand shows rows. A row can hold a route name, a bus number, a gate letter, a distance, or nothing at all. The separator between the parts changes from row to row.

**Write the function template `printRow(ostream& out, const string& sep, const Ts&... items)`.** It writes all the items into `out`, in order, with `sep` between two neighbours (not before the first and not after the last), and then one newline `'\n'`. With no items it writes only the newline. It returns, as an `int`, how many items it wrote. The items can be any types that `<<` can print.

The program around it reads the rows, calls your template with different lists of types, and collects each row in a string stream before printing it.

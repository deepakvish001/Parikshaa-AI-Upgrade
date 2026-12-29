Write `static TreeMap<String, Card> paySheet(List<Row> rows)`: one card per worker name, names in increasing order. Each row is a day of work: name, scene number, pay. A name can appear in many rows.

`Card(int first, int last, int days, long total)` holds: the scene of the name's **first row** in the list, the scene of their **last row**, the number of their rows and the sum of their pay. "First" and "last" mean the order of rows, not the size of scene numbers.

The records `Row(String name, int scene, int pay)` and `Card`, and the printing, are written.

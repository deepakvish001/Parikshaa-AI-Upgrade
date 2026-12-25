A film unit writes one row for every day of work: the worker's name, the scene number and the pay for that day. One name can appear in many rows.

Each worker needs one `Card(int first, int last, int days, long total)`: the scene of their **first row** in the list, the scene of their **last row** in the list, the number of their rows and the sum of their pay. "First" and "last" mean the order of the rows, not the size of the scene numbers.

**Write the method `paySheet`.** `static TreeMap<String, Card> paySheet(List<Row> rows)` returns one card per name, with the names in increasing order. The records `Row(String name, int scene, int pay)` and `Card` are written for you, and so is the printing.

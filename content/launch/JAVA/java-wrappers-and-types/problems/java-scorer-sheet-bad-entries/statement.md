**Write the method `static int readRuns(String entry, int fallback)`**, which turns a typed entry into a number.

If `entry` can be read as an `int` by Java's `Integer.parseInt`, return that number. Otherwise return `fallback`. A sign `+` or `-` in front is allowed. Entries like `4x` or `--2` are junk, and a number too big or too small for `int` is junk too.

The program calls your method for every one of the `n` entries and prints the total of the good entries and the number of junk entries.

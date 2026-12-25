A gully cricket scorer typed `n` entries into a phone. Some are proper whole numbers, others are junk like `4x` or `--2`.

**Write the method `static int readRuns(String entry, int fallback)`.** If `entry` can be read as an `int` by Java's `Integer.parseInt`, return that number. Otherwise return `fallback`. A sign `+` or `-` in front is allowed. A number too big or too small for `int` is junk too.

The program calls your method for every entry and prints the total of the good entries and the number of junk entries.

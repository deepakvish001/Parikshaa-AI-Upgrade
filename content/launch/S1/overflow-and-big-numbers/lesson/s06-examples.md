The four examples sit next to the idea they show:

**Example 1** (in "Choosing the type"): a field of 50000 × 50000 metres has an area of 2500000000 square metres. Each side fits in `int`, so the inputs are read as `int`, and the multiply is made 64-bit with `1LL *` in C++ and `(long)` in Java. Without that, Java prints -1794967296.

**Example 2** (in "Choosing the type"): three salaries, each up to 10^9, add up to 2999999999 for the given input. Here the values themselves are read straight into 64-bit boxes, so every `+` is 64-bit.

**Example 3** (in "Where the cast goes"): 2147483647 + 1 done in 64-bit gives 2147483648. Done in `int`, Java would print -2147483648.

**Example 4** (in the dry run below): the seconds in 100000 days. `perDay` is a `long long` / `long`, so `days * perDay` is done in 64-bit even though `days` is an `int`: when the two sides of an operation have different types, the smaller one is widened first.

For each example, change one value to its smallest allowed number and check that the answer still makes sense.

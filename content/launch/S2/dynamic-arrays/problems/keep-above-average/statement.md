Ramesh runs a chai stall near the ghats in Varanasi. Every evening he writes the day's result: a **profit** is a positive number and a **loss** is a negative number (a rainy day can cost him money).

After `n` days he wants to see his good days: the days whose result is **strictly above the average** of all `n` days.

**Print how many days are above the average, and then their results in the order of the days.**

Write the function `aboveAverage(v)`. It gets the list `v` of results and returns a **new** list with the values that are strictly above the average, in the same order. The program around it prints the size of your list and the list.

The average is `total / n`, and it may not be a whole number. Compare exactly: a value `x` is above the average when **`x · n > total`**, worked out in 64-bit integers (`long long` / `long`). A value **equal** to the average does not count. If no value is above the average (for example, when all values are equal), print `0` and then an empty line.

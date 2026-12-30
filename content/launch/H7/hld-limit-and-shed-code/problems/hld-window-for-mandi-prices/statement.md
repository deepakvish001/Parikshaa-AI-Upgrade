**Write a class `Limit` that lets each shop ask a mandi's price service only so many times in a sliding window, and remembers just 2 counts for each shop (and which window they belong to).**

The program makes one `Limit(limit, window)`. `now` is the time in whole seconds; it never goes back. Time is cut into fixed windows of `window` seconds: the first starts at 0, the next at `window`, and so on. A window contains its first second and not the first second of the next.

For a shop at time `now`:

- `cur` is the number of its requests served so far in the fixed window that contains `now`.
- `prev` is the number of its requests served in the fixed window **just before** that one: 0 if there were none, however busy older windows were.
- `gone` is the number of seconds from the start of the present window to `now`, from 0 to `window - 1`.
- The **estimate** is `prev * (window - gone) / window + cur`.

The methods:

- `ask(shop, now)`: if the estimate plus 1 is not more than `limit`, serve the request, count it and return `True`. If not, return `False`; a refused request is not counted.
- `left(shop, now)`: return how many requests in a row this shop could still have served at this very second, 0 if none. It changes nothing.

**The comparison is exact.** The estimate can be a fraction such as 2.1; do not round it and do not use floats. Multiply both sides by `window` and compare whole numbers.

**In Java, C++ and JavaScript.**

- `ask` returns `true` or `false`. The names are the same in all three languages.
- JavaScript: `/` does not drop the part after the decimal point, because every number is a float. Whole numbers up to 2^53 are exact.

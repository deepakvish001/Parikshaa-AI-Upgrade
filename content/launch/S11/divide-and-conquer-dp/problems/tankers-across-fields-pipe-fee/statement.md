There are `W` tankers and `m` fields. Give each field a whole number of tankers, possibly `0`; the total given is **at most** `W`.

Field `i` earns by **blocks**: its first `loads` tankers earn `rate` rupees each, its next block earns its own rate, and so on. The rates of a field **never go up** from one block to the next. A field can take at most the total size of its blocks.

To give a field any water, you pay its pipe fee `fee[i]` rupees **once**. A field with `0` tankers costs and earns nothing.

**Find the largest total of earnings minus fees.**

Write the function `bestEarning(m, W, fee, blocks)` (in Python and C: `best_earning`) that returns it. In Python `blocks[i]` is a list of `(loads, rate)` pairs; the other languages get the pairs in flat arrays, as the starter shows.

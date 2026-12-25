A bus company's desk answers the same questions again and again. It wants each answer worked out only once.

**Write the decorator `memo`.** The function it returns takes any number of positional arguments (all integers). If the decorated function has already **returned** a value for the same arguments, give that value back without running the function again. Otherwise run it and remember the value.

- Each decorated function remembers its own answers.
- The order of the arguments matters.
- A value such as `0` is an answer like any other.
- A call that raises is not remembered: the next such call runs the function again.

The program decorates three functions, `ways(n)`, `fare(a, b)` and `bay(n)`. `ways` calls itself. Each real run of a function is counted and the counts are printed, so running it too often shows. Do not use `functools.lru_cache` or `functools.cache`.

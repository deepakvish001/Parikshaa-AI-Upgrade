Write `static Rule mergeRules(List<Rule> rules)`, with `record Rule(long a, long b)`: return **one** rule that does to every score the same as all `m` rules one after another, **in the given order**.

Rule `(a, b)` turns a score `s` into `(a * s + b)` modulo `1000000007`. Keep both `a` and `b` below `1000000007`. For an empty list, return the rule that changes nothing.

The program applies your one rule to each of `q` scores. Try `reduce`, which folds a stream into a single value.

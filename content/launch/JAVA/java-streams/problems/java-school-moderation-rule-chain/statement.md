The exam cell changes a raw score by `m` moderation rules, **in the given order**. Rule `(a, b)` turns a score `s` into `(a * s + b)` modulo `1000000007`. Then `q` students ask for their final score.

`Rule` is `record Rule(long a, long b)`.

**Write `static Rule mergeRules(List<Rule> rules)`.** Return **one** rule that does to every score the same as all `m` rules one after another. Keep both `a` and `b` below `1000000007`. For an empty list, return the rule that changes nothing.

The program applies your one rule to each of the `q` scores. Try `reduce`, which folds a stream into a single value.

**Write four rules that can be joined into bigger rules: `AtLeast`, `AllOf`, `AnyOf` and `Not`.** A scholarship office uses them to say who may apply.

Two things are given. A `Student` has `get(field)`, which returns a number for `marks`, `income` or `distance`. The interface `Rule` has one method, `passes(student)`, which returns true or false.

- `AtLeast(field, least)` passes when that field of the student is `least` or more.
- `AllOf(rules)` passes when every rule in the list passes. It asks them in the order of the list and **stops at the first one that does not pass**. With an empty list it passes.
- `AnyOf(rules)` passes when one rule in the list passes. It asks in the same order and **stops at the first one that passes**. With an empty list it does not pass.
- `Not(rule)` passes when `rule` does not.

A joined rule can be a part of another joined rule, and one rule can be a part of many. A rule is asked about many students, one after the other, and remembers none of them: each `passes` asks again.

The program keeps the list that it gave to `AllOf` or `AnyOf` and may add to it later. **Your rule must not change when that happens.**

The program also has a rule of its own, `Below`. It passes when a field is less than a limit, and it writes down its name each time it is asked.

**Write the classes `HigherMarks`, `ByName`, `Reversed`, `InOrder` and `MeritList`**, so that a merit list can be sorted by rules that are put together like bricks.

Two things are given. A `Student` has `name`, `age` and the method `marks(subject)`, where `subject` is `maths`, `science` or `total`. The interface `Rule` has one method, `compare(a, b)`, for two students. It returns a number below `0` when `a` stands before `b`, above `0` when `b` stands before `a`, and `0` when the rule cannot decide. **Only the sign counts, not the size.**

- `HigherMarks(subject)`: the student with more marks in `subject` stands first.
- `ByName()`: the name that is first in the alphabet (compare the characters) stands first.
- `Reversed(rule)`: what `rule` says, turned round. What `rule` cannot decide stays undecided.
- `InOrder(rules)`: asks the rules of the list one after another. The first that can decide decides. With no rules, or when none decides, the answer is `0`. The program goes on changing its own list afterwards. That must not change your `InOrder`.
- `MeritList(rule)` starts without students:
  - `add(student)` adds a student. No name comes twice.
  - `setRule(rule)` replaces the rule.
  - `names()` returns the list of all names, sorted by the rule. Students the rule cannot separate stay in the order of adding.
  - `rank(name)` returns 1 plus the number of students the rule puts before this one, so undecided students share a rank. An unknown name gives `0`.

The program has a rule of its own, `Younger`. In Python the method is `set_rule`.

**Write the class `CounterBoard`**: a board with many named counters that many threads read and change at the same time.

The interface `Rule` is given. Its method `next(now)` gets a counter's value and answers the new one. An answer below `0` means "refused".

- `CounterBoard(List<String> names)`: one counter for each name, all at `0`. The program changes its list afterwards; the board must not notice.
- `long value(String name)`: the counter's value.
- `long change(String name, Rule rule)`: asks the rule once and stores its answer. It returns the new value. When the rule refuses, the counter stays as it was and `change` returns `-1`.
- `long take(String name)`: returns the value and sets the counter to `0`, in one step.

For a name that is not on the board each method returns `-1`, and the rule is not asked.

What must hold with many threads:

- Between the moment `change` shows the rule a value and the moment it stores the answer, no other thread may change or take **that** counter.
- `change` asks its rule **exactly once**, also when threads meet.
- Two changes of **different** counters never wait for each other. The program's rules are slow, and it checks this.

Two equal names may be two different `String` objects.

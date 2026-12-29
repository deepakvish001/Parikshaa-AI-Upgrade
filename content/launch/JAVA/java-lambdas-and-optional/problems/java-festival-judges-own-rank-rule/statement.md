Write the functional interface `Judge` and the class `Stage`, which keeps the leading act of a stage. Each act gets a `cheer` score, a length in `minutes` and a `crew` size; if two acts are equal under the rule, the earlier one stays ahead.

`Judge`:
- abstract `int rank(Act a, Act b)`: negative if `a` is ahead, positive if `b` is, `0` if this rule cannot decide;
- `static Judge higher(ToIntFunction<Act> key)`: puts the larger key ahead;
- `default Judge flipped()`: the opposite rule;
- `default Judge thenBy(Judge next)`: this rule, and `next` only when this gives `0`.

`Stage`: constructor `Stage(Judge judge)` and `Act perform(Act a)`, returning the leading act after `a`.

`Act(int no, int cheer, int minutes, int crew)` and the rest are written; the program builds one judge from your methods and its own lambda, and prints the leader after every act.

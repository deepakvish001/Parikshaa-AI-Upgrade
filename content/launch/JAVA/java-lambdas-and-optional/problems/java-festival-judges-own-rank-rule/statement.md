A village festival has some stages. Acts perform one after another, and each act gets a `cheer` score, a length in `minutes` and a `crew` size. The judges decide the order of these three things, and for each whether **more** or **less** is better. If two acts are equal in all three, the one that performed earlier is ahead.

**Write your own functional interface `Judge` and the class `Stage`.**

`Judge` has:
- one abstract method `int rank(Act a, Act b)`: negative if `a` is ahead of `b`, positive if `b` is ahead, `0` if this rule cannot decide;
- `static Judge higher(ToIntFunction<Act> key)`: a judge that puts the larger key ahead;
- `default Judge flipped()`: the opposite rule;
- `default Judge thenBy(Judge next)`: this rule, and `next` only when this one gives `0`.

`Stage` has a constructor `Stage(Judge judge)` and a method `Act perform(Act a)` that returns the act leading this stage after `a`.

The record `Act(int no, int cheer, int minutes, int crew)` and the rest of the program are written for you. It builds one judge from your methods and a lambda of its own, and after every act prints the number of the leader of that stage.

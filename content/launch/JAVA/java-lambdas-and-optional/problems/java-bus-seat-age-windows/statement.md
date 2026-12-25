A bus conductor has a list with the age of every rider on board. The depot keeps two age windows, window `A` and window `B`, and asks for counts.

**Write two methods.**

- `between(lo, hi)` returns a `Predicate<Integer>` that is true when the age is from `lo` to `hi`, both included.
- `countPassing(ages, rule)` returns how many entries of `ages` pass `rule`. Equal ages count separately.

The rest of the program is written for you. It makes both windows with `between`, and builds "outside A", "in both" and "in at least one" with `negate`, `and` and `or`. Riders may also board between questions.

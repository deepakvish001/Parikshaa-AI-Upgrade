Write two methods over a list of rider ages.

- `between(lo, hi)` returns a `Predicate<Integer>` that is true when the age is from `lo` to `hi`, both included.
- `countPassing(ages, rule)` returns how many entries of `ages` pass `rule`. Equal ages count separately.

The program is written. It makes two age windows `A` and `B` with `between`, and builds "outside A", "in both" and "in at least one" with `negate`, `and` and `or`. Riders may also board between questions.

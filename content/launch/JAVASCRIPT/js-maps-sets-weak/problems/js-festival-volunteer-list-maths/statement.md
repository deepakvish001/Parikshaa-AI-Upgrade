A festival committee keeps volunteer lists. Each list is a `Set` of names, and a `Set` keeps the order in which names were added.

**Write three functions.** Each takes two sets `a` and `b` and returns a **new** `Set`; `a` and `b` must not change.
- `inAny(a, b)`: names in `a` or in `b`. First the names of `a` in their order, then the names only in `b` in the order of `b`;
- `inBoth(a, b)`: names in both, in the order of `a`;
- `onlyFirst(a, b)`: names in `a` but not in `b`, in the order of `a`.

Write them yourself with `add`, `has` and loops: the judge's `Set` has no `union` or `intersection`.

The program around your functions keeps the lists by name, calls your functions, can later add a name to any list, and prints the lists.

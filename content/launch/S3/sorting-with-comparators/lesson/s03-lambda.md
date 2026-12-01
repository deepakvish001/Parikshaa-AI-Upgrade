A comparator is just a function, usually 1 or 2 lines used in 1 place. A **lambda** lets you write the function right where you pass it.

**C++ lambda.** The shape is `[capture](parameters) { body }`:

- `[](int a, int b) { return a > b; }` takes 2 ints and returns `true` when `a` must come **before** `b`. Here that means descending.
- The **capture list** `[...]` says which outside variables the body may use. `[]` uses none. `[t]` copies `t` into the lambda. `[&]` uses every outside variable **by reference**, with no copy; it is the usual choice inside `main`, for example when sorting indices by `score[i]`.

`sort` is a template, so the lambda is built right into the sorting code: it costs no more than a plain `<`.

**Java lambda.** The shape is `(a, b) -> expression`, or `(a, b) -> { statements; return x; }`. It fills the 1 method of the `Comparator<T>` interface: `compare(a, b)` returns an `int`, **negative** if `a` comes first, **0** for a tie, **positive** if `b` comes first. Note the 2 different contracts:

| | C++ comparator | Java comparator |
|---|---|---|
| Returns | `bool` | `int` |
| Meaning | `true` if a goes before b | negative, 0 or positive |
| Tie | `false` both ways | 0 |
| Outside variables | named in `[...]` | used directly, if effectively final |

"Effectively final" means the local variable is never changed after it is set. If you change it later, the lambda does not compile. Reading `score[i]` from an array is fine.

For Java numbers, compare with `Integer.compare(a, b)` or `Long.compare(a, b)`, never with `a - b` (see the traps section).

**Worked example 2: 3 lambdas.** Numbers are sorted by absolute value, then by distance from `target = 10` with `[target]`, and last, the indices 0 to 4 are sorted by `score[i]`, highest first, with `[&]`. Java needs `Integer[]` for all 3, because a comparator works only on objects.

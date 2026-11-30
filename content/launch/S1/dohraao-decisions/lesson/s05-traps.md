**C++ traps from this part:**

- `if (x = 5)` compiles and is always true. Compile with warnings and read them.
- `1 < x < 5` compiles and is almost always true. Write `1 < x && x < 5`.
- A missing `break` in `switch` falls through into the next case.
- Any non-zero number counts as true in a condition.

**Java traps from this part:**

- Compare `String` values with `equals`, not `==` (S2 explains why).
- `&` and `|` on booleans do not short-circuit; use `&&` and `||`.
- A missing `break` falls through, the same as in C++.
- `switch` on a `String` works in Java, but not in C++.

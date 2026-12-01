**Helper functions.** A rule you use twice, or a rule with more than one condition, gets its own small function whose name says what it answers:

- `canStand(r, c)`: is the cell inside the grid and not a wall?
- `nextState(s)`: the state 1 second later.
- `stepFrom(cell, dir)`: the cell after 1 move on a ring.

Now the main loop reads like the checklist: compute the target, ask `canStand`, then move or count a bump. The boundary check lives in 1 place, so a bug in it is fixed once.

In C++, a lambda inside `main` is the shortest helper. `[&]` captures the grid and its sizes by reference, so the lambda needs no parameters for them:

```
auto inside = [&](int r, int c) { return r >= 0 && r < rows && c >= 0 && c < cols; };
```

In Java, write a `static` method and keep the grid and its sizes in `static` fields.

**Clear names.** `rows`, `cols`, `turn` and `firstSeen` cost a few letters more than `n`, `m`, `t` and `f`, but they stop the most common grid slip: swapping rows and columns.

> **Note:** Write directions as data. 2 arrays `dr` and `dc` and 1 loop over 4 directions have 1 place to get wrong instead of 4 copied `if` blocks.

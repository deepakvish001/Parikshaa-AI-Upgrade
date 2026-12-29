**Write the base class `Build` and its kinds `LibraryBuild` and `QuickBuild`**: a run with fixed steps, some of which may be skipped, and a clean-up that always happens.

`Build` has these methods:

- `run()` goes through the steps `fetch`, `compile`, `test`, `pack` in this order. When a step's turn comes, and not earlier, it asks `skips(step)` with that name. If the answer is true, the step is not called; otherwise it is called once.
- `fetch()`, `test()` and `clean()` do nothing in `Build`; a kind may write them. `compile()` and `pack()` are left open; each kind must write them.
- `skips(step)` answers false in `Build`; a kind may write it.

A step fails by throwing (Python `ValueError`, Java `IllegalArgumentException`, C++ `invalid_argument`, JavaScript `Error`). Then no later step is asked about or called. **`clean()` is called once at the end of every run**, after success and after failure. `skips` is never asked about it.

`run()` itself never throws. It returns:

- `ok` when nothing failed
- `failed-<step>` for the first step that failed, even if `clean()` fails too
- `failed-clean` when only `clean()` failed

A build may run again, and then starts afresh.

The two kinds get a `log`; its method `add(word)` is given:

- `LibraryBuild(log)`: `compile`, `test`, `pack` and `clean` each add their own name to the log.
- `QuickBuild(log)`: a `LibraryBuild` that skips `test`.

The program extends your `Build` with kinds of its own.

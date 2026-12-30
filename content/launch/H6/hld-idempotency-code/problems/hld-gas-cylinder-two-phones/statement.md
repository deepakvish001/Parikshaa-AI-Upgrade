**Write a class `Desk` for the app servers of a gas agency, so that of several requests with one key only one does the booking and the others wait or get its answer.**

Each server has its own `Desk(store, lease)`. **All desks share one `store` and nothing else**:

- `store.get(key)` returns the value of the key, or `None` when it has none.
- `store.swap(key, old, new)` puts `new` in place of `old` and returns `True`. If the value is not `old` at that moment, it changes nothing and returns `False`. It is atomic. Values are `None`, numbers, texts, and lists of these.

Between any 2 calls to the store, another server may act. So after a `False`, read again and decide again.

**`begin(now, key)`** is called when a request comes. It returns one of these:

- `("done", answer)` if the key has a kept answer.
- `("wait", 0)` if another run holds the key.
- `("run", n)` if this request holds the key from `now` on. `n` counts the runs of this key: 1, 2, 3 and so on.

A run holds the key for `lease` seconds. When `lease` or more seconds have passed since its `begin`, its server may be dead, and the next `begin` starts a new run.

**`finish(key, n, answer)`** is called at most once for each run, by its own desk.

- If run `n` is still the newest run of the key, return `True`. An `answer` that is a text is kept for ever. `None` says that the booking failed: keep no answer, and the next `begin` may start the next run at once; the count of runs goes on. A run may finish after its lease, if no newer run has started.
- If a newer run has started, return `False` and change nothing.

**In Java, C++ and JavaScript.**

- Java and C++: the store holds values of a type you write yourself, `Value` in `Desk`: a `record` in Java, a `tuple` in C++. Change its fields as you like. `swap` compares all of them.
- `begin` returns a `Reply` in Java and C++, `new Reply("run", n)` or `{"run", n}`, and an array in JavaScript, `["run", n]`.
- For `None`, as the value of a key and as `answer`: `null` in Java and JavaScript, `nullopt` in C++.

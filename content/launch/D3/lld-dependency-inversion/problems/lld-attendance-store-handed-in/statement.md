**Change `AttendanceApp` so that it keeps its rows in the store it is given**, and write `MemoryStore`, one such store.

The app in the editor works, but it keeps every row inside itself. Now the office and the gate must share one store, and the school has a store of its own, `BookStore`.

The interface `AttendanceStore` is given. A row is a day and a roll number.

- `save(day, roll)` adds a row. It does not check whether the row is there already.
- `has(day, roll)` tells whether the row is there.
- `rolls(day)` returns the roll numbers of that day, **in any order**.

You write:

- `MemoryStore()`: a store that starts empty and keeps its rows in memory. Two stores never share rows.
- `AttendanceApp(store)` with three methods:
  - `mark(day, roll)`: when the roll is not in the store for that day, saves it and returns true. Otherwise saves nothing and returns false.
  - `present(day)` returns how many rolls the store has for that day.
  - `absent(day, size)` returns the roll numbers from `1` to `size` that are not present that day, smallest first. Rolls above `size` do not matter here.

Two apps may stand on one store, and the gate scanner writes into a store without any app. So every answer must come from the store as it is at that moment.

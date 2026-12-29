**Write the class `Store`**, a key-value store in memory whose keys can expire and whose changes can be taken back.

The interface `Clock` is given. Its one method, `now()`, returns the time in whole seconds. The program moves the clock by hand and may give the same clock to several stores, which share nothing else.

`Store(clock)` starts empty. Keys and values are texts.

- `set(key, value)` stores the value. The key now never expires, even if it had a deadline before.
- `setFor(key, value, seconds)` stores the value with a deadline: `now() + seconds`. **From the deadline on, the key is not there.**
- `get(key)` returns the value, or an empty text when the key is not there.
- `remove(key)` takes the key out. It returns `true` when the key was there, otherwise `false`.
- `keys()` returns the keys that are there, in alphabetical order. The list belongs to the caller, who may change it.
- `begin()` opens a transaction. When one is open already, the new one lies inside it.
- `rollback()` closes the innermost open transaction and takes back every change made since its `begin()`, also those of transactions committed inside it.
- `commit()` closes the innermost open transaction and keeps its changes. If another is open around it, the changes now belong to that one.

`rollback` and `commit` return `true`, or `false` when no transaction is open; then nothing happens.

Changes are visible at once, also inside a transaction. A rollback does not turn back the clock: a key that comes back has its **old value and its old deadline**, and is not there if that deadline has passed.

In Python the method is `set_for`.

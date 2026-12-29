**Write the classes `MemoryStore` and `FileStore`**, two stores that nobody can tell apart from the answers they give.

The interface `Store` is given. Keys and values are words.

- `put(key, value)` keeps the value under the key, in place of an older one. It returns true if the key is new, false if it was there.
- `get(key, fallback)` returns the value, or `fallback` if the key is missing. Asking never adds the key.
- `remove(key)` takes the key out and returns true. For a missing key it does nothing and returns false.
- `keys()` returns a new list of the keys in alphabetical order. The caller may change it, and the store must not notice.

A removed key is missing, and a later `put` makes it new again.

`MemoryStore()` starts empty and keeps everything in the object. `FileStore(file)` keeps everything in a `LineFile`, which is given too: `append(line)` adds a line at the end, `lines()` returns a copy of all the lines. A line can never be changed or taken out. So the store writes down what happened:

- every `put`, also of a known key, adds one line `put key value`
- every `remove` that returns true adds one line `drop key`; nothing else adds a line

**A new `FileStore` on a file that already has lines** begins with exactly what the old store held at the end. It reads the lines and adds none. Only the newest store on a file is used.

The program around your classes gives each command to both stores and compares the answers.

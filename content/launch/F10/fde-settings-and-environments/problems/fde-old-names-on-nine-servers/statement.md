Bring a settings file with old names up to date, and note what the hospital should clean up.

You gave your settings better names: `wait` became `wait_seconds`, and later `wait_ms`, counted in thousandths of a second. Most hospitals still have old files, some from version 2, so the program must read **both** names.

**Write `bring_up_to_date(file, renames)`.** `file` is a dict from names to values. `renames` is the list of all name changes, **oldest first**. Each is a dict with `old`, `new` and sometimes `times`: the number by which an old value must be multiplied.

Go through the renames in order. For each one whose `old` name is there **now** (it may have come from an earlier rename):

1. Take the old name away. If the rename has `times`, multiply its value by it.
2. If the new name is not there, put the value under the new name, and note `moved`.
3. If the new name is there already, **its value stays**. Note `same` if the old value, after step 1, equals it, and `clash` if not.

Settings that no rename speaks of stay as they are.

**Return `{"settings": …, "notes": …}`**: the settings after all renames, and the notes in the order made, each `{"old": …, "new": …, "what": …}`.

Your settings had bad names, and you gave them better ones. In version 3 `wait` became `wait_seconds`; in version 5 `wait_seconds` became `wait_ms`, and is now counted in thousandths of a second. But nine of the eleven hospitals still have files with the old names, some from version 2, and nobody can visit all the servers this month. So the program must read **both** names and tell the hospital what to clean up.

**Write `bring_up_to_date(file, renames)`.** `file` is a dict from names to values. `renames` is the list of all name changes, **oldest first**. Each is a dict with `old`, `new` and sometimes `times`: the number by which an old value must be multiplied.

Go through the renames in order. For each one whose `old` name is there **now** (it may have come from an earlier rename):

1. Take the old name away. If the rename has `times`, multiply its value by it.
2. If the new name is not there, put the value under the new name, and note `moved`.
3. If the new name is there already, **its value stays**. Note `same` if the old value, after step 1, equals it, and `clash` if not.

Return `{"settings": …, "notes": …}`: the settings after all renames, and the notes in the order made, each `{"old": …, "new": …, "what": …}`. Settings that no rename speaks of stay as they are.

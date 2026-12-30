**Write a class `Log` that keeps the parcel scans of a courier hub, so that several groups can read the same scans, each at its own speed.**

The program makes one `Log(parts)`. The scans lie in `parts` partitions, numbered from 0. In each partition the first scan has offset 0, the next 1, and so on. Scans are never removed.

- `append(key, text)` puts a scan at the end of partition `place(key, parts)` and returns `(partition, offset)`. The function `place` is given: the sum of the character codes of `key`, modulo `parts`.
- `join(group, start)` adds a new group. For each partition a group has a **read position** and a **saved position**, both the offset of the next scan. With `start` equal to `"old"` both begin at 0. With `"new"` both begin at the present end of each partition, so the group gets only scans added later.
- `read(group, part, limit)` returns a list of the texts from the group's read position in partition `part`, in order of offset, at most `limit` of them. It moves the read position past them. With nothing left it returns `[]`.
- `commit(group)` copies the group's read positions into its saved positions, in all partitions.
- `restart(group)` is a crash of the group: its read positions go back to its saved positions, in all partitions.
- `lag(group)` returns how many scans, over all partitions, lie at or after the group's saved positions.

A group joins once, before any other call names it. No group may change what another group sees.

**In Java, C++ and JavaScript.**

- Java and C++: `append` returns a `Spot` with `partition` and `offset`.
- JavaScript: `append` returns `{ partition, offset }`.
- In Java the `place` you are given is a static method of `Log`.

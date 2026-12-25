A cricket scorer keeps one match as groups inside groups: a match holds innings, an innings holds spells, a spell holds overs, and balls can sit at any depth. A **group** is `{ name, parts }`, where `parts` is an array of balls and groups. A **ball** is an object whose property `runs` is a number.

**Write the generator function `innings(node)`** for a ball or a group.

- For a ball it yields its runs.
- For a group it goes through `parts` in order, and after all of them it yields the string `name total`, where `total` is the sum of all runs inside the group at any depth. An empty group has total `0`.
- The generator **returns** the total (of a ball, its runs).

It must be **lazy**: a ball's `runs` is read only when that ball's value is about to be yielded. The driver counts how many different balls have been read.

The managing partner calls: "Why can Meera, an intern, read the file of the bank fraud case?" In the firm's staff directory a group can have other groups as members: the interns are in the appeals team, the appeals team is in the litigation department. Nobody remembers who put what where. He wants the answer **and the way**.

**Write `explain(person, file, groups)`.** Return `{"open": ..., "way": [...]}`.

- `groups` maps a group's name to its members: names of people and names of groups. Group names begin with `@`. A person is **in** a group when they are a member of it, or when they are in one of its member groups, however deep.
- The directory has grown for fifteen years. Two groups may hold each other. A member may be a group that is not in `groups` any more: such a group has no members.
- `file` has `readers` and `walls`. Both are lists of names of people and groups. A **wall** keeps out those who once worked for the other side.

Decide in this order:

1. If a name in `walls` is the person, or a group the person is in, the file is closed: `"open": False`, and `way` shows the way to that name.
2. Otherwise, if a name in `readers` is the person, or a group the person is in, the file is open: `"open": True`, and `way` shows the way to that name.
3. Otherwise it is closed, and `way` is `[]`.

A **way** begins with the person and ends with the name on the list. Each step leads from a name to a group that has it as a **direct** member: `["meera", "@interns", "@appeals"]`. If the person's own name is on the list, the way is `["meera"]`.

Give the shortest way. If several are equally short, give the one that is smallest when the ways are compared name by name from the start, as Python compares lists of texts.

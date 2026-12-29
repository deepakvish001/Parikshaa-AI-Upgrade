**Write `explain(person, file, groups)`: say whether a person may open a file, and show the way through the groups.**

A law firm's partner asks why an intern can read a bank fraud file. In the staff directory groups can be members of other groups, and nobody remembers who put what where.

- `groups` maps a group's name to its members: names of people and of groups. Group names begin with `@`. A person is **in** a group when they are a member of it, or are in one of its member groups, however deep.
- Two groups may hold each other. A member group may be missing in `groups`: it has no members.
- `file` has `readers` and `walls`, both lists of names of people and groups. A **wall** keeps people out.

Decide in this order:

1. If a name in `walls` is the person, or a group they are in, the file is closed: `"open": False`, and `way` leads to that name.
2. Otherwise, if a name in `readers` is the person, or a group they are in, it is open: `"open": True`, and `way` leads to that name.
3. Otherwise it is closed, and `way` is `[]`.

A **way** begins with the person and ends with the name on the list. Each step goes from a name to a group that has it as a **direct** member: `["meera", "@interns", "@appeals"]`. If the person's own name is on the list, it is `["meera"]`.

Give the shortest way. If several are equally short, give the smallest when compared name by name from the start, as Python compares lists of texts.

**Return `{"open": ..., "way": [...]}`.**

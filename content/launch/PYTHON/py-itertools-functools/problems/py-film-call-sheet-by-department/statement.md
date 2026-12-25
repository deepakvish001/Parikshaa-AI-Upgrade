On a film set, `n` crew members signed in this morning, in no fixed order. Each entry is a pair: the department and the person's name. The manager wants one row for each department.

**Write the function `call_sheet(entries)`.** `entries` is a list of `(department, name)` tuples. Return a list of strings, one for each department, in alphabetical order of department. A row holds the department, the number of entries in it, and then its names in alphabetical order, all separated by single spaces.

Two crew members may have the same name. Each entry counts, so such a name is written as many times as it was signed.

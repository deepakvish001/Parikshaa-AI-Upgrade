Make one row for each department from a film crew's sign-ins.

**Write the function `call_sheet(entries)`.** `entries` is a list of `n` tuples `(department, name)`, in no fixed order. **Return a list of strings**, one for each department, in alphabetical order of department. A row holds the department, the number of entries in it, and then its names in alphabetical order, all separated by single spaces.

Two crew members may have the same name. Each entry counts, so such a name is written as many times as it was signed.

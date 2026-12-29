**Write the class `History`**, which keeps every version of a document as changes only and can rebuild any of them.

A document has named sections, each with one word of text. Given are:

- `Change(section, text)`: the section now has this text. The empty text `""` means the section was erased.
- `Vault`, an interface that the program implements: `put(version, changes)` stores the list for a version, in place of an older list; `get(version)` returns it; `remove(version)`; `versions()` returns the stored numbers, smallest first.

`History(vault)` starts from what is in the vault. The vault may already hold versions of an earlier `History`; then the working copy is the newest version, otherwise it is empty.

- `write(section, text)` and `erase(section)` change the working copy. `erase` returns `false` if there is no such section, otherwise `true`.
- `now()` returns the working copy: texts `section:text`, in alphabetical order of the sections.
- `commit()` makes a new version, numbered one more than the newest (the first is `1`), and returns its number. Into the vault goes **only what differs from the newest version**, one change a section, in alphabetical order. If nothing differs, it stores nothing and returns `0`.
- `rebuild(version)` returns that version in the form of `now()`; the working copy stays as it is. The program asks only for versions in the vault.
- `goTo(version)` makes the working copy equal to that version, `false` if it is not in the vault. The next `commit()` is still compared with the newest one.
- `drop(version)` removes one version. All others must rebuild as before. So the changes of the next version become exactly what differs from the version now before it (the empty document if there is none); that list may be empty. The newest version cannot be dropped: `false`, also if there is no such version.

No other list in the vault may change. In Python the method is `go_to`.

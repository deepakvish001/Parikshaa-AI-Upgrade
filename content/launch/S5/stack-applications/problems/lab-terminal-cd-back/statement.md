Folders form a tree with root `/`, and you start in `/`. Process `q` commands:

- `cd <path>`: move. A path is folder names, `.` and `..` joined by `/`. A leading `/` starts from the root (`/` alone is the root), otherwise from the current folder. A name goes down into that folder (it exists); `.` stays; `..` goes up, and at the root stays.
- `cd -`: go back to the folder you were in just before the last `cd` (any `cd`, also `cd -`). At the very beginning that folder is `/`.
- `pwd`: print the full path, like `/home/ravi`, or `/`.

**For every `pwd`, print the current folder.**

Write `changeDir(path)` and `printDir()` (in Python and C: `change_dir`, `print_dir`). Paths can be tens of thousands deep with 100000 commands, so copying the whole path on every `cd` is too slow.

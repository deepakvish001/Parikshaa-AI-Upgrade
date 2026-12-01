In the computer lab of a Jaipur school, the old terminal has only two commands that Class 9 may use. Mr. Iyer wants a program that tells him where a student ends up. The folders form a tree with the root `/`. At the start, the student is in `/`.

You get `q` commands, one per line:

- `cd <path>`: move to another folder. A path is folder names, `.` and `..` joined by `/`.
  - If it starts with `/`, it starts from the root; otherwise it starts from the current folder. The path `/` alone means the root.
  - A name goes one folder down into the folder with that name. Every folder you name exists.
  - `.` stays where you are. `..` goes one folder up; at the root, `..` stays at the root.
- `cd -`: go back to the folder you were in just before the last `cd` (any `cd`, also `cd -`). So two `cd -` in a row bring you back to where you started. At the very beginning, that previous folder is `/`.
- `pwd`: print the full path of the current folder, like `/home/ravi`, or `/` for the root.

**For every `pwd`, print the current folder.**

Write two functions: `changeDir(path)` and `printDir()` (in Python and C: `change_dir`, `print_dir`). A path can be tens of thousands of folders deep and there can be 100000 commands, so copying the whole path on every `cd` (to remember it for `cd -`) is too slow.

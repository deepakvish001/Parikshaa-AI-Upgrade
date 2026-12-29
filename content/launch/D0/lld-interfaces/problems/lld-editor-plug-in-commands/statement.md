**Write the classes `Append`, `Cut` and `Editor`**, so that an editor can learn new commands while it runs.

Given are `Step`, with the two texts `name` and `word`, and the interface `EditorCommand`:

- `name()`: the name by which the command is called.
- `run(text, word)`: returns the new text.

Your two commands:

- `Append()`, named `append`: returns `text` with `word` after it.
- `Cut()`, named `cut`: returns the part of `text` before the first place where `word` stands. When `word` is not there, `text` stays whole.

`Editor()` starts with the empty text and no commands:

- `install(command)`: returns true. When a command of that name is installed, it returns false and the old one stays.
- `remove(name)`: returns true when it removed the command, false when there is none of that name.
- `run(steps)`: a list of `Step`. If **every** name is installed, the steps run in order, each on the text the one before left, and it returns true. If some name is not installed, it returns false and **no command is run at all**.
- `text()`: the text now.
- `names()`: the installed names in alphabetical order.
- `unknown()`: the names that `run` did not find, each once, in the order in which they were first missed. All missing names of a refused list count. A name leaves this list when a command of that name is installed; missed again later, it comes at the end.

The two lists returned belong to the program: it may change them, and your editor must not notice.

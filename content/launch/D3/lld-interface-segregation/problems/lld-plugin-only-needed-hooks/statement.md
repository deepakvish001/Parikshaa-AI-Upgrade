**Rewrite `PluginHost`, `Greeter` and `SaveCounter`**, so that a plug-in writes only the hooks that it needs.

A text editor calls its plug-ins when it starts, when a file is saved and when it stops. Today the host only takes children of `FullPlugin`, a class with three hooks, most of them empty. New plug-ins do not want that class.

Given are `Log` with `write(line)`, which prints a line, and four small interfaces:

- `Plugin`: `name()`. Every plug-in has it.
- `StartHook`: `onStart()`; `SaveHook`: `onSave(file)`; `StopHook`: `onStop()`. A plug-in has any of the three.

Write:

- `Greeter(name, log)` has only the start hook: it writes `<name> hello`.
- `SaveCounter(name, log)` has only the save and the stop hook. It counts saves silently; at the stop it writes `<name> saved <count>` and counts from 0 again.
- `PluginHost()`, which is not running at first:
  - `add(plugin)`: returns `false` and does nothing when a plug-in of this name is already there. Otherwise keeps it and returns `true`. If the host is running, the start hook of the new plug-in is called at once.
  - `start()`: calls the start hooks in the order of adding. Returns `false`, and calls nothing, if already running.
  - `save(file)`: calls the save hooks in the order of adding. Returns `false`, and calls nothing, if not running.
  - `stop()`: calls the stop hooks **in the reverse order of adding**. Returns `false`, and calls nothing, if not running. After a stop the host can start again.

The program has two plug-ins of its own, `Door` (start and stop) and `Mirror` (save), and it asks which hooks your plug-ins have. An empty hook counts as one. In JavaScript a plug-in has a hook when it has the method. You may remove `FullPlugin`.

In Python the hooks are `on_start`, `on_save` and `on_stop`.

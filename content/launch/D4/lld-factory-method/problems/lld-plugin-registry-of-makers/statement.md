**Write `PluginRegistry` and the two plug-ins `RunningTotal` and `UpperLimit`.** The registry makes a plug-in by its name, but no plug-in's name stands in its code.

Given: the interface `Plugin` with one method, `handle(number)`, which returns a number; and `Maker`, a function that takes a whole number `setting` and returns a new `Plugin`. (In Java `Maker` is an interface with the method `make(setting)`; a lambda fits.)

`PluginRegistry()` starts empty:

- `register(name, maker)` keeps the maker under `name` and returns `true`. If the name is taken, the old maker stays and it returns `false`.
- `unregister(name)` removes the name and returns `true`, or `false` if it is not there. Plug-ins already made go on working, and the name is free again.
- `create(name, setting)` calls the maker with `setting` and returns the plug-in. For an unknown name it returns nothing (`None`, `null`, `nullptr`). **A maker is called once for each such `create`, and at no other time.**
- `names()` returns the names in alphabetical order, as a new list that the caller may change.

The plug-ins:

- `RunningTotal(start)`: `handle` adds the number to a sum that begins at `start`, and returns the sum.
- `UpperLimit(limit)`: `handle` returns the number, but at most `limit`.
- Each has a static method `install(registry)`. It registers a maker of its class, under `total` and under `limit`, and returns what `register` returned.

The program registers makers of its own plug-in too, and counts their calls. In C++ `register` is a reserved word, so there the method is `registerMaker`.

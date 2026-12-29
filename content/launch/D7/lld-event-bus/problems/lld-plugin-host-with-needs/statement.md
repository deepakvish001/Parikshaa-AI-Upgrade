**Write the class `PluginHost`**, which starts plug-ins only after the ones they need, stops them the other way round, and goes on when one fails to start.

The interface `Plugin` is given. `name()` and `needs()` (a list of names) always answer the same. `start()` returns `false` when the start failed. `stop()` returns nothing.

- `add(plugin)` takes a plug-in, which is `off` at first. It returns `false` and changes nothing when the name is known already. Needs may be added later, or never.
- `startAll()` goes through the plug-ins in the order of adding and brings up each one that is not running. To bring up a plug-in, first bring up its needs, in the order of `needs()`, **all of them, even after one that did not come up**. Then:
  - if all of them are running, call `start()`: the plug-in is `running` or `failed`;
  - otherwise it is `blocked`, and `start()` is not called. This is also so for a need that nobody added, and for plug-ins that need each other in a circle, or need themselves.

  One `startAll()` calls `start()` of a plug-in at most once. The next `startAll()` tries `failed` and `blocked` ones again. It returns the names it has started, in order.
- `stop(name)` stops the plug-in and every running one that needs it, directly or through others. Those started last are stopped first. It returns their names in the order of stopping; the list is empty when the plug-in is not running.
- `stopAll()` stops all running ones, those started last first, and returns their names in that order.
- `state(name)` returns `off`, `running`, `failed`, `blocked`, or `unknown` for a name never added. A stopped plug-in is `off`; stopping changes no other state.
- `running()` returns the names of the running ones, in the order of starting. The caller may change the list; the host must not notice.

In Python the methods are `start_all` and `stop_all`.

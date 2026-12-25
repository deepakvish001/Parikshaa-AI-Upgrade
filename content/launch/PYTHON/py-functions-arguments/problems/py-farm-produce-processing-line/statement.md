Each farm keeps its own registry of processing steps for a crate's weight. A step is an ordinary function `fn(value, *args, **kwargs)` with some arguments fixed in advance.

**Write `make_registry()`.** It returns `(register, build)` for one farm; two farms share nothing.

- `register(name, fn, *args, **kwargs)` stores a step under `name`, replacing any old one.
- `build(*names, limit=None)` returns `None` if any name is not registered. Otherwise it returns a function `run(value)`.
- `run(value)` passes the value through the steps in the order of `names`, each as `fn(value, *args, **kwargs)`. If `limit` is not `None`, the value is cut down to at most `limit` after **each** step. It returns `(result, uses)`, where `uses` counts the calls of this `run`, including this one.

A built line keeps the steps as they were **when it was built**; registering a name again later changes only lines built afterwards. A name may appear several times, and with no names the value is unchanged.

The step functions and the program around them are written for you.

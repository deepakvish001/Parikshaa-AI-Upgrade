A kite festival club has a base object `Kite`. Each new kite type hangs below a parent type and may change how a kite flies or what it is called, often by asking the parent first.

**Write three functions.**
- `extend(parent, methods)` returns a new type: an object whose prototype is `parent`, holding `methods` as its own properties.
- `make(type, fields)` returns a new kite whose prototype is `type`, holding `fields` as its own properties.
- `superCall(home, self, name, ...args)` runs the version of method `name` found **above** `home` (the type where the running method is written), with `this` set to `self`, and returns its result.

Types are changed after kites exist: methods are added, replaced or deleted. Every kite must see the change at once.

The base `Kite`, the methods of the types and the printing are written for you.

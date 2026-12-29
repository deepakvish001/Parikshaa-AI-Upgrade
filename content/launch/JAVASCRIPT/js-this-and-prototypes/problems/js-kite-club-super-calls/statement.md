**Write three functions** for kite types that hang below a base object `Kite`.
- `extend(parent, methods)` returns a new type: an object whose prototype is `parent`, holding `methods` as its own properties.
- `make(type, fields)` returns a new kite whose prototype is `type`, holding `fields` as its own properties.
- `superCall(home, self, name, ...args)` runs the version of method `name` found **above** `home` (the type where the running method is written), with `this` set to `self`, and returns its result.

Types are changed after kites exist: methods are added, replaced or deleted. Every kite must see the change at once.

The base `Kite`, the methods of the types and the printing are written for you.

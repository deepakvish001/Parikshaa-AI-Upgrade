A toy factory has many maker functions. Its big machine, the keyword `new`, is broken, so the workers need their own.

**Write `construct(F, ...args)`.** It must give back what `new F(...args)` would give:

1. Make a fresh object whose prototype is `F.prototype`. If `F.prototype` is not an object, use `Object.prototype`.
2. Run `F` with that object as `this` and with all of `args`.
3. If `F` returned an object or a function, give back that. Otherwise (nothing, a number, a string, `null`) give back the fresh object.

Do not use `new` or `Reflect.construct`: every maker writes down `machine` instead of `hand` when the real `new` called it.

The makers and the printing are written for you. For each order the program prints the type of the result, where its prototype points (`maker`, `plain` or `function`), its tag, total, `hand` or `machine`, the number of the order that first produced this same result, and its label or `-`.

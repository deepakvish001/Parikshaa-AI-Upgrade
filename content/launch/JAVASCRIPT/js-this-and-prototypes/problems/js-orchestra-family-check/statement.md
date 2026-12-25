An orchestra keeps its sections as constructor functions: a `Violin` section's prototype hangs below the `Strings` prototype, and so on. Players change seats, and sections are sometimes rebuilt.

**Write `isA(value, C)`.** It returns `true` when `value instanceof C` would be `true` for an ordinary constructor `C`: `C.prototype` is somewhere in the prototype chain of `value`. The value itself does not count as part of its chain. A value that is not an object or a function (a number, string, boolean, `null`, `undefined`) gives `false`.

The `instanceof` operator has been rigged here: these constructors make it answer `false`. The `isPrototypeOf` of the sections lies too. Walk the chain yourself.

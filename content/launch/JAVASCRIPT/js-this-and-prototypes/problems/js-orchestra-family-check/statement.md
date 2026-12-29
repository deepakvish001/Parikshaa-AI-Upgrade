**Write `isA(value, C)`.** It returns `true` when `value instanceof C` would be `true` for an ordinary constructor `C`: `C.prototype` is somewhere in the prototype chain of `value`. For example, the prototype of a `Violin` section hangs below the `Strings` prototype. The value itself does not count as part of its chain. A value that is not an object or a function (a number, string, boolean, `null`, `undefined`) gives `false`.

The `instanceof` operator has been rigged here: these constructors make it answer `false`. Their `isPrototypeOf` lies too. Walk the chain yourself.

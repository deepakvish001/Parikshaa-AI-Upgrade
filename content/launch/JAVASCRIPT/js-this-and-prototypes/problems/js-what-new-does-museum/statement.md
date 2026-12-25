A museum creates its records with constructor functions: tickets, member cards, stamps, guides and halls. The constructors are written for you. They refuse to run with `new` or `Reflect.construct`.

**Write `myNew(Ctor, ...args)`** that does what `new Ctor(...args)` does:

1. make a new object whose prototype is `Ctor.prototype`;
2. run `Ctor` with that object as `this` and with all of `args`;
3. if `Ctor` returns an object or a function, give that back; otherwise give back the new object.

Some constructors return something: a member card that exists already, a function, an array, or a plain value such as a number, a string or `null`.

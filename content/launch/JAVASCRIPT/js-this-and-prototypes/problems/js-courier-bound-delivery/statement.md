**Write `hardBind(fn, ctx, ...preset)`** without using `bind`. It returns a new function such that:
- a plain call, a method call or `call` runs `fn` with `this` set to `ctx`, whoever the caller is, and returns what `fn` returns;
- `new` on it ignores `ctx`: it behaves like `new fn(...)`. The new object belongs to `fn`'s prototype, and if `fn` returns an object, that object is the result;
- in every case `fn` gets the `preset` items first, then the new ones.

The result of `hardBind` can be bound again. The function it is tested with, `Delivery`, writes parcels into whatever `this` is; it and the printing are written for you.

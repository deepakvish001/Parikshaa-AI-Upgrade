Write a family of exception classes and the function `admit`, which gives a patient one bed and some units of blood, and throws when it cannot.

A ward `w` holds free `beds`, ordinary `blood` units and `rare` blood units.

Classes:
- `WardError`, derived from `runtime_error`, built from a message.
- `NoBed`, a `WardError` (no constructor arguments).
- `NoBlood`, a `WardError` built from an `int`; its method `missing()` returns that number.
- `RareBlood`, a special kind of `NoBlood`, also built from the number of missing units.

`void admit(Ward& w, int units, bool rare)` checks in this order:
1. if `units` is 0 or less, throw `WardError("bad request")`;
2. if there is no free bed, throw `NoBed`;
3. take one bed, then `units` from the chosen blood stock. If the stock is too small, throw `RareBlood` (rare) or `NoBlood` (ordinary) with `units - stock`. **The bed must be free again** before the exception reaches the caller, and the stock stays as it was.

The rest is written. It also throws `WardError` from its own checks, catches each class with its own message and prints the stock after every request.

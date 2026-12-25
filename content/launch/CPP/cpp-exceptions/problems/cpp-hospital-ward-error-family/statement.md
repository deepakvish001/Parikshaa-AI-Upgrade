A hospital ward keeps free `beds`, units of ordinary `blood` and units of `rare` blood. Admitting a patient takes one bed and some units of blood of one of the two types.

**Write these exception classes and one function.**
- `WardError`, derived from `runtime_error`, built from a message.
- `NoBed`, a `WardError` (no constructor arguments).
- `NoBlood`, a `WardError` built from an `int`; its method `missing()` returns that number.
- `RareBlood`, a special kind of `NoBlood`, also built from the number of missing units.

`void admit(Ward& w, int units, bool rare)` checks in this order:
1. if `units` is 0 or less, throw `WardError("bad request")`;
2. if there is no free bed, throw `NoBed`;
3. take one bed, then take `units` from the chosen blood stock. If the stock is too small, throw `RareBlood` (rare) or `NoBlood` (ordinary) with `units - stock`. **The bed must be free again** before the exception reaches the caller, and the stock stays as it was.

The program around it is written for you. It also has its own checks that throw `WardError`, and it catches each class with its own message. After every request it prints the stock.

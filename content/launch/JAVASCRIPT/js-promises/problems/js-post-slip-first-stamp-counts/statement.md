A post office keeps one slip for every registered letter. The first decision written on a slip is final. A decision may also say "take whatever that other office says", and then the slip is already decided even though the answer has not arrived.

**Write `makeSlip()`.** It returns an object with:

- `promise`: the promise of the slip.
- `resolve(x)`: `x` is a number or a promise. A number fulfils `promise` with it. A promise makes `promise` follow it.
- `reject(r)`: rejects `promise` with `r`.
- `state()`: `"empty"` if no call was accepted yet, `"waiting"` while it follows a promise that has not settled, `"kept"` when fulfilled, `"returned"` when rejected.

`resolve` and `reject` return `true` if this call was accepted and `false` if it was ignored. After one accepted call, every later call is ignored. This holds also while the slip is still waiting.

The program around your function makes the slips and the promises of the other offices, settles them, and lets all pending promise work finish before it asks for a state.

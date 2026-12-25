Two hospitals keep secret notes about patients. A patient is a **frozen object** `{ name, bed }` made by the program: you cannot add anything to it. Two different objects are two different patients, even when name and bed are the same.

**Write the class `Vault`.** Each `new Vault()` is one hospital with its own records. A record belongs to one patient object and has a pin and a list of notes. The methods are:

- `admit(p, pin)`: makes an empty record. Returns `"ALREADY"` if `p` has one here, else `"OK"`.
- `write(p, pin, word)`: adds a note. Returns `"OK"`.
- `read(p, pin)`: returns the number of notes and the last one, like `"2 fever"`, or `"EMPTY"` when there is none.
- `changePin(p, oldPin, newPin)`: returns `"OK"`.
- `drop(p, pin)`: removes the record. Returns how many notes it had.
- `move(other, p, pin)`: moves the record, with pin and notes, to the vault `other`. Returns `"ALREADY"` (nothing changes) if `other` has a record of `p`, else `"OK"`.

`write`, `read`, `changePin`, `drop` and `move` return `"UNKNOWN"` if there is no record of `p` here, and then `"DENIED"` if the pin is wrong. `"UNKNOWN"` and `"DENIED"` change nothing.

A vault object must have **no properties of its own**: nobody may see the records through it. Keep them in a `WeakMap`.

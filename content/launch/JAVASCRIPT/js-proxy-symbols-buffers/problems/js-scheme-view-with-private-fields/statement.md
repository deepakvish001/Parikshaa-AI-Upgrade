A bank keeps a savings scheme as one object. Every customer's passbook is made with `Object.create(view)`, so it inherits from what the counter sees.

**Write `counterView(scheme)`.** It returns a view of `scheme`. A name that starts with `_` is private:

- reading it gives `undefined`, and `in` says `false`;
- writing or deleting it through the view is refused (the operation returns `false`);
- `Reflect.ownKeys(view)` does not list it.

Every other name behaves exactly as on a plain object, **also for a passbook that inherits from the view**. The scheme has a getter `interest` (from `principal` and `rate`) and a setter `deposit` (adds to `principal`). Used through a passbook, they must work with that passbook's values, and a write through a passbook must not change the scheme.

A bank keeps `n` accounts. Every account is an object with a field `balance`, and some accounts also have a field `fn` (a file number). Three counter functions use `this` as the account.

**Write `Function.prototype.myCall(account, ...args)` and `Function.prototype.myApply(account, list)`.**

- Both run the function with `this` equal to `account` and give back what it returns. An error thrown by the function must reach the caller.
- `myCall` takes the arguments one by one. `myApply` takes them in one array; `list` may be `null`, which means no arguments.
- After the call the account must have exactly the fields it had before. No field may be lost, changed or left behind (the function itself may change `balance`).
- While your functions are tested, `call`, `apply`, `bind` and `Reflect.apply` are removed.

The counter functions are written for you: `add` puts all amounts into the balance and returns the new balance; `take` removes the sum of the amounts, or throws if the sum is more than the balance; `count` returns how many arguments it got.

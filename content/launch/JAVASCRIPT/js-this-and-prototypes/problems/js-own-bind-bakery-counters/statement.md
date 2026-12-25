A bakery has `n` counters. Each counter is an object, and the function `bill(...items)` adds an order to the counter that is `this`. The owner makes order buttons: a button remembers its counter and some item prices typed in advance.

**Write `Function.prototype.myBind(counter, ...preset)`.** It returns a new function. When the new function is called with some arguments, it runs the original function with `this` equal to `counter` and with the preset items first, then the new ones, and returns its result.

- The call does not happen at the time of `myBind`.
- The button keeps its counter even when it is placed on another counter and called as that counter's method.
- A button can be bound again. The counter of the first binding stays, and the new preset items come after the old ones.
- One button can be used many times; a use must not change what it has preset.
- `Function.prototype.bind` is removed while your code is tested. `call` and `apply` are allowed.

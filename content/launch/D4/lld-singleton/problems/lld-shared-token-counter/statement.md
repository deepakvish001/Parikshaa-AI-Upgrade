**Write the classes `TokenCounter` and `Desk`**, so that all the desks of a clinic give out tokens from one common count.

`TokenCounter` has exactly one object.

- `TokenCounter.getInstance()` is a static method and always returns that one object.
- `nextToken()` returns the next number: `1`, then `2`, then `3` and so on. No number is given twice.
- `given()` returns how many tokens were given in all, `0` at the start.

`Desk(name)` is a normal class: the clinic has many desks.

- `callNext()` takes the next token from the common counter and returns the desk's name, a `-` and the number, for example `eye-7`.
- `lastToken()` returns the number that **this desk object** took last, or `0` when it has not taken any.

A desk may be opened again under the same name. That is a new `Desk` object: its `lastToken()` is `0`, but the common count goes on.

The program around your classes has a kiosk of its own. It takes tokens straight from `TokenCounter.getInstance()`, without a desk. These numbers belong to the same count.

In Python the methods are `get_instance`, `next_token`, `call_next` and `last_token`.

**Write the class `Officer`**, so that an expense goes up from one officer to the next until someone may approve it.

The interface `Approver` is given. It has one method, `approve(amount)`: it returns the name of the one who approves an expense of `amount` rupees, or `nobody`.

`Officer(name, limit)` is an `Approver`. At first it is at work and has nobody above it. Its methods:

- `setNext(next)` puts another `Approver` above this officer. A second call replaces the first.
- `setAway(away)`: `true` means the officer is away from now on, `false` means back at work.
- `approve(amount)`: an officer who is at work approves an `amount` up to and including `limit`, and returns the own name. In every other case the officer asks the one above and returns that answer. With nobody above, the answer is `nobody`.
- `total()` returns the sum of the amounts that this officer approved himself. It starts at `0`.

An officer higher up may have a smaller limit, and two officers may have the same one above them.

The program around your class has an `Approver` of its own, `Board`: it approves only amounts that divide by its `step`. It can stand above an officer. So `Officer` may only call `approve` on the one above, and must not ask for its class or its limit.

In Python the methods are `set_next` and `set_away`.

**Write the classes `AccessRules` and `GuardedReport`**, so that a report can be used only as far as the user's role allows.

Given are the class `User`, whose `role()` may change at any time, and the interface `Report`. All its methods return a word:

- `title()`, `read(section)`, `write(section, text)`, `clear(section)`

`AccessRules()` starts with nothing allowed. An action is `read`, `write` or `clear`.

- `allow(role, action)` allows it. Allowing twice is the same as once.
- `forbid(role, action)` takes it back. If it was not allowed, nothing happens.
- `can(role, action)` returns true or false. A role never seen before can do nothing.

`GuardedReport(real, user, rules)` is itself a `Report` and stands in front of the report `real`:

- `title()` is open to every role.
- `read` needs the action `read`. `write` needs `write`. `clear` needs **both** `write` and `clear`.
- If the user may do it, the guard passes the call on to `real` and returns its answer unchanged.
- If not, it returns `denied`, and `real` is **not called at all**.

The role and the rules of the moment of the call count, not those of the moment when the guard was made. Role names are free: your classes must not know any of them.

`real` may be any `Report`, also a kind you have not seen, or another guard.

In Python the method is `set_role`.

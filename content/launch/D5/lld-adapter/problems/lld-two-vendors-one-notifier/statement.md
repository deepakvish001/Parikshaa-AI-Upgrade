**Write the classes `SmsNotifier`, `ChatNotifier` and `AlertDesk`**, so that two very different vendors look the same to the desk.

The interface `Notifier` is given: `send(to, text)` returns `sent`, `bad-address`, `busy` or `failed`. The two vendor classes are given too and may not be changed.

`SmsNotifier(vendor)` works with `SmsVendor`. Its `submit(text, numbers)` takes a **list** of numbers, each with `+91` in front, and returns a whole number: above 0 is `sent`, `-1` is `bad-address`, `-2` is `busy`, anything else is `failed`. `to` comes without `+91`. One `send` makes one `submit`.

`ChatNotifier(vendor)` works with `ChatVendor`:

- `open(user)` returns a session number; `user` is `to` as it is. Then `push(session, text)`, then `close(session)`.
- `open` and `push` may throw a `ChatError`. Its `code` is a text: `no-user` is `bad-address`, `slow-down` is `busy`, anything else is `failed`. When nothing is thrown, it is `sent`.
- **Every opened session is closed exactly once**, also when `push` throws. When `open` throws, there is nothing to close. No `ChatError` leaves `send`.

`AlertDesk()` starts empty:

- `addNotifier(notifier)` adds one at the end. The same vendor may be added twice.
- `alert(to, text)` tries the notifiers in that order and stops at the first `sent`. It returns `sent`, or else the answer of the last one tried. An empty desk returns `failed`.

The program adds a third `Notifier` of its own, `LetterBox`. In Python the method is `add_notifier`.

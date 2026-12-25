A school already has the class `Student`, written for you. Its `fee()` is the student's `tuition` plus `Student.levy`, an amount the school may raise at any time. Its `card()` returns the name, and `due()` returns `fee()` minus what was paid.

**Write the class `Hosteller` that extends `Student`.**

- `new Hosteller(name, tuition, room)` keeps the field `room` and starts with `meals = 0`.
- `eat(k)` adds `k` meals.
- `fee()` is the fee of an ordinary student **plus `40` for every meal**.
- `card()` is the card of an ordinary student followed by ` room ` and the room number.

`pay` and `due` must keep working for hostellers without being written again.

**Write the classes `FromStep`, `ToStep`, `DateStep` and `OptionStep`**, so that a ticket can only be asked for in one order: from, to, date, and then the options.

Each step has only the methods that make sense at that moment, and each method returns the next step:

- `FromStep()` is the start. `leaveFrom(city)` returns a `ToStep`.
- `ToStep`: `goTo(city)` returns a `DateStep`. The city we leave from is refused: `ValueError` in Python, `IllegalArgumentException` in Java, `invalid_argument` in C++, `Error` in JavaScript.
- `DateStep`: `onDay(day)` returns an `OptionStep`.
- `OptionStep`: `seat(kind)`, `meal(kind)` and `passenger(name)` return an `OptionStep`, in any order and as often as you like. For seat and meal the last call counts; `passenger` adds a name. `build()` returns the `Ticket`. Without a call the seat is `sleeper`, the meal is `none` and nobody is named.

The class `Ticket(from, to, day, seat, meal, passengers)` is given. Only `FromStep()` is made by the program, so the other constructors are up to you.

**A step never changes.** Every method leaves its own step as it was and returns a new one. So a step can be kept, and two tickets can go on from the same step without disturbing each other.

A step must not have the methods of another step: the program asks for the method, or the class, before it calls.

In Python the names are `leave_from`, `go_to` and `on_day`.

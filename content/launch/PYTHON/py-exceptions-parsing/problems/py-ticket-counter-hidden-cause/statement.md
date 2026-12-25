A small railway station has a ticket machine. It gets one typed request per line, like `agra 3`: a station name and a number of seats. Requests are often badly typed, and the clerk wants **one kind of error** for all of them, without losing the real Python error behind it.

**Write the exception class `BookingError` (a subclass of `Exception`) and the function `fare_for(fares, request)`.** `fares` is a dict from station name to the fare of one seat. Split the request at spaces. Return the fare multiplied by the number of seats, or raise `BookingError` with the message of the **first** matching problem:

1. fewer than 2 words: `short request`, caused by the `IndexError`;
2. more than 2 words: `long request`, no cause;
3. the station is not in `fares`: `unknown station`, caused by the `KeyError`;
4. `int()` does not accept the seat word: `bad seat count`, caused by the `ValueError`;
5. the number is less than 1: `no seats`, no cause.

"Caused by" means the error's `__cause__` must be that low-level error. The program around your code prints the message and the type name of `__cause__` (`NoneType` when there is no cause).

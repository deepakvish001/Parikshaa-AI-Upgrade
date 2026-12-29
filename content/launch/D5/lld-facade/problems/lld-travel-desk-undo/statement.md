**Write the class `TravelDesk`**, which books a whole trip with one call: train, rooms and cabs. If something cannot be had, everything booked so far for this trip is given back.

These classes are given, above your part. A returned `0` means refused, and then nothing was taken:

- `Trains`: `book(people)` returns a ticket number; `cancel(ticket)`.
- `Hotel`: `reserve(rooms)` returns a key number; `release(key)`.
- `Cabs`: `send()` sends **one** cab and returns its number; `callOff(cab)`.

You write `TravelDesk(trains, hotel, cabs)` with two methods:

- `book(people)` works in this order:
  1. One `book(people)` at the trains. Refused: the answer is `no-train`.
  2. One `reserve(rooms)` at the hotel. Two people share a room; an odd one gets a room alone. Refused: `no-room`.
  3. One `send()` after another. A cab takes `4` people, the last one may have empty places. When any cab is refused: `no-cab`.

  After a refusal nothing more is asked. What this trip holds is given back **in the opposite order**, the last taken first, each thing once. When all is booked, it returns `trip-N`: `trip-1` for this desk's first booked trip, then `trip-2`, and so on. A refused trip uses no number.
- `cancel(trip)` gets the number `N`. It gives back everything of that trip in the opposite order and returns true. If this desk has no such trip, or it was cancelled before, it does nothing and returns false. A number is never used again.

Two desks, `a` and `b`, share the three given objects, but each counts its own trips. In Python, `callOff` is `call_off`.

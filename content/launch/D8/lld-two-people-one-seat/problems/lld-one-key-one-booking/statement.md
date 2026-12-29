**Write the class `BookingDesk`**, which books places in a hall. A phone with a bad network may send the same request many times, so every request has a key, and one key books and pays only once.

The interface `Till` is given: `charge(person, count)` takes the money and returns a receipt number, `1` or more, or `0` when the payment is refused. It is slow.

- `BookingDesk(places, till)`: so many places are free.
- `left()`: the free places. Places whose payment is still running count as gone.
- `book(key, person, count)`:
  - **The key is new.** When fewer than `count` places are free, it returns `0` and does not ask the till. Otherwise it charges once. With a receipt number the places are booked, the key is kept, and the number is returned. When the till returns `0`, the places are free again and `0` is returned.
  - **The key has a booking.** For the same person and the same count it returns the same receipt number, even when no place is free. For another person or count it returns `-1`. Nothing else happens.
  - A request that got `0` leaves nothing behind: its key is new again, for anybody.

**`book` and `left` may be called from many threads at once.** When the same request comes many times at the same moment, only one booking is made and all calls return its number. Requests with different keys must be able to be at the till at the same time. More places than there are must never be booked.

Accept or cancel bookings so that any two keep at least `gap` free time units between them.

A booking `[start, end)` uses the ground from time `start` up to, but not including, `end`. **Between any two bookings there must be at least `gap` free time units**.

- `book(start, end)`: if the new booking keeps the required break from every booking in the diary, save it and return `1`. Otherwise save nothing and return `0`.
- `cancel(start)`: delete the booking that begins exactly at `start`. Return `1` if there was one, otherwise `0`.

**Write the class `TurfDiary`** with the constructor `TurfDiary(gap)` and these two methods. A call must not check every booking. In C the constructor is `diary_new`.

A library has `n` readers. At the start every reader is in a book club of their own. Then `q` events happen one after another. Each event is `t a b`, where `a` and `b` are readers.

- `t = 1`: a **feud** starts between the club of `a` and the club of `b`. If `a` and `b` are in the same club, the library rejects this event and nothing changes. Otherwise it is accepted.
- `t = 2`: the clubs of `a` and `b` ask to **merge**. If they are already one club, the answer is yes. If there is a feud between the two clubs, the answer is no and nothing changes. Otherwise they become one club.

A feud is between clubs, not only between the two readers named. It never ends. When clubs merge, the new club has all the feuds of both old clubs.

**For every event, say whether it is accepted.**

Write the function `answerEvents(n, t, a, b)` (in Python and C: `answer_events`) that returns a string of `q` characters: `Y` for an accepted event and `N` for a rejected one.

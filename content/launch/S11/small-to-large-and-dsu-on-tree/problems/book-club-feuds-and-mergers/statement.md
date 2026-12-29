There are `n` readers, each in a club of their own at the start. Then `q` events `t a b` happen one after another. **For every event, say whether it is accepted.**

- `t = 1`: a **feud** starts between the club of `a` and the club of `b`. It is rejected if `a` and `b` are in the same club; otherwise it is accepted.
- `t = 2`: the clubs of `a` and `b` ask to **merge**. If they are already one club, the answer is yes. If there is a feud between the two clubs, the answer is no. Otherwise they become one club.

A rejected event changes nothing. A feud is between clubs, not only between the two readers named, and never ends. A merged club has all the feuds of both old clubs.

Write the function `answerEvents(n, t, a, b)` (in Python and C: `answer_events`) that returns a string of `q` characters: `Y` for an accepted event and `N` for a rejected one.

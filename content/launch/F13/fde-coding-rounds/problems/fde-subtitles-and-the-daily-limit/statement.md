Decide which films can be translated in time, refuse the others, and plan each day. **Write `plan_films(limits, films)`.**

A studio sends the subtitles of its films to a translation model that takes only so many lines a day. Last time it promised nine films, and two were late. This time Ms. Revathi wants to refuse in time.

**Input**

- `limits[d]`: the number of lines we may send on day `d`. Day `0` is today. Lines that are not used on a day are lost.
- `films`: a list in the order in which the studio was asked. Each film has a `name`, its number of `lines`, `ready` (the first day on which we may send lines of it) and `due` (the last such day). A film may be sent in pieces on several days, in any amounts.

**First, who is accepted**

1. Go through the films in the given order.
2. Accept a film if there is **some** plan in which it and **all films accepted before it** are sent completely in time. That plan may put earlier films on other days than you had thought.
3. Otherwise refuse it, and go on with the next film. A refused film gets no line at all.

**Then the plan for the accepted films**

On each day, look at the accepted films that are ready and not finished. Send the one with the smallest `due` first (equal `due`: the one that comes first in `films`), as many lines as are left of it or as the day allows. Then the next one, until the day's limit is used up or nothing is waiting. This way every accepted film is finished in time.

**Return a dict**: `refused`, the names in the order of `films`, and `days`, one dict for each day from film name to the lines sent on that day, only where that is more than 0.

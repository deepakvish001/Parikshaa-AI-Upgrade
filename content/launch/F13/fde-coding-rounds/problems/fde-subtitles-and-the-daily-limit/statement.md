A studio in Chennai sends the subtitles of its films to a translation model. The contract allows only so many lines a day, and other teams use some of them, so each day has its own limit. In March the studio promised nine films and found out in the last week that two would be late. Ms. Revathi wants a plan **today** that says which films she must refuse.

**Write `plan_films(limits, films)`.** `limits[d]` is the number of lines we may send on day `d`; day `0` is today. `films` is a list in the order in which the studio was asked. Each film has a `name`, its number of `lines`, `ready` (the first day on which we may send lines of it) and `due` (the last such day). A film may be sent in pieces on several days, in any amounts. Lines that are not used on a day are lost.

**First, who is accepted.** Go through the films in the given order. Accept a film if there is **some** plan in which it and **all films accepted before it** are sent completely in time. That plan may put earlier films on other days than you had thought. Otherwise refuse it, and go on with the next film. A refused film gets no line at all.

**Then the plan for the accepted films.** On each day, use the limit like this: among the accepted films that are ready and not finished, send the one with the smallest `due` first (equal `due`: the one that comes first in `films`), as many lines as are left of it or as the day allows; then the next one, until the day's limit is used up or nothing is waiting. This way every accepted film is finished in time.

Return a dict: `refused`, the names in the order of `films`, and `days`, one dict for each day from film name to the lines sent on that day, only where that is more than 0.

Grid ke upar-baayein junction se neeche-daayein junction tak ka sabse kam total kiraya nikaalo.

Junctions `n` rows aur `m` columns me hain. Tum sirf **east** (agle column) ya **south** (agli row) ja sakte ho, ek baar me ek sadak, aur **har sadak ka apna kiraya hai**:

- `east[r][c]` junction `(r, c)` se `(r, c+1)` tak ka kiraya hai.
- `south[r][c]` `(r, c)` se `(r+1, c)` tak ka kiraya hai.

**Sabse kam total kiraya return karo.**

Function `cheapestTrip(east, south)` likho (Python aur C me: `cheapest_trip`) jo ye lautaye.

Ek shahar me junctions `n` rows aur `m` columns me hain. Farida upar-baayein wale junction par hai aur craft mela neeche-daayein wale par. Shared auto sirf **east** (agle column) ya **south** (agli row) jaate hain, ek baar me ek sadak, aur **har sadak ka apna kiraya hai**. `east[r][c]` junction `(r, c)` se `(r, c+1)` tak ka kiraya hai, aur `south[r][c]` `(r, c)` se `(r+1, c)` tak ka.

**Mele tak pahunchne ka sabse kam total kiraya batao.**

Function `cheapestTrip(east, south)` likho (Python aur C me: `cheapest_trip`) jo ye lautaye.

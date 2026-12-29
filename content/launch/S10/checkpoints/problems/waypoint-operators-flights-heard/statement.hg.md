Har waypoint ke liye gino ki uska radio operator kitni flights sunta hai.

- `n` waypoints aur `n - 1` airways ek tree hain.
- `q` flights hain. Flight `k` `s_k` se `t_k` tak simple route leti hai, har waypoint ke upar se, dono ends bhi.
- `w` ka operator wo flight sunta hai jo `w` ya `w` se ek airway door waypoint ke upar se jaaye.

**Har waypoint par kitni flights sunayi deti hain, batao.** Flight ek hi baar ginti hai, chahe kai sunne wale waypoints se guzre.

Function `heardFlights(n, airways, flights)` likho (Python aur C me: `heard_flights`) jo waypoints `1` se `n` ke `n` numbers lautaye.

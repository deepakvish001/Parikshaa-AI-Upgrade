Ek airway network me `n` waypoints hain jo `n - 1` airways se jude hain. Kisi bhi waypoint se baaki sab tak pahunch sakte hain, to do waypoints ke beech theek ek simple route hai.

Aaj `q` flights udti hain. Flight `k` waypoint `s_k` se waypoint `t_k` tak simple route leti hai, aur us par ke har waypoint ke upar se guzarti hai, dono ends bhi.

Waypoint `w` ka radio operator ek flight ko sunta hai agar flight khud `w` ke upar se, ya `w` se ek airway se jude kisi waypoint ke upar se guzarti hai.

**Har waypoint ke liye batao ki uska operator kitni flights sunta hai.** Ek operator ek flight ko ek hi baar ginta hai, chahe wo aise kai waypoints se guzre jo operator sun sakta hai.

Function `heardFlights(n, airways, flights)` likho (Python aur C me: `heard_flights`) jo waypoints `1` se `n` ke liye `n` numbers lautaye.

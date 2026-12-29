**Upar-left cell se neeche-right cell tak route ki sabse badi safety, aur us safety ke saath sabse kam moves batao. Koi sookha route hi nahi to dono ke liye -1 lautao.**

- Town `r` rows aur `c` columns ka grid hai. `W` paani bhari cell aur `.` sookhi.
- Move side judi cell me jaata hai, `W` cell me kabhi nahi.
- Sookhi cell ka **gap** wahan se kisi bhi `W` cell tak ke sabse kam side steps hain, ye maan kar ki har cell paar ho sakti hai.
- Route ki **safety** uski saari cells ka sabse chhota gap hai, dono siron samet.

`safestRoute(grid)` likho (Python aur C me: `safest_route`).

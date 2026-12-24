Tez baarish ke baad ek town ko `r` rows aur `c` columns ki grid me banaya gaya hai. `W` paani bhari cell hai aur `.` sookhi. Ek tanker upar-left cell se shuru hota hai aur use neeche-right cell tak jana hai. Wo side judi cell me jata hai aur `W` cell me kabhi nahi ghus sakta.

Sookhi cell ka **gap** wahan se kisi bhi `W` cell tak ke sabse kam side steps hain, ye maan kar ki har cell paar ho sakti hai. Route ki **safety** us par padi saari cells ka sabse chhota gap hai, dono siron samet.

Driver sabse badi safety chahta hai. Us safety wale routes me wo sabse kam moves chahta hai.

**Wo safety aur wo moves batao. Agar koi sookha route hi nahi to dono ke liye -1 lautao.**

Function `safestRoute(grid)` likho (Python aur C me: `safest_route`).

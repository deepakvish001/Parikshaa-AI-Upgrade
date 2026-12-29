Ek metro me `n` stations aur `m` links hain. Station `i` par roz `w[i]` riders hain. Band station par train na ruk sakti hai na guzar sakti hai. **Batao kaunsa band station kholein, aur uske baad sabse badi zone value.**

- **Zone** open stations ka sabse bada set hai jisme sab links aur open stations se ek doosre tak pahunchte hain. Value uske stations ke riders ka total hai.
- Zyada se zyada ek band station khul sakta hai.
- Station tabhi kholo jab uske zone ki value aaj ki sabse badi value se strictly zyada ho.
- Kai stations se same best value mile to sabse chhota number lo.
- Kisi ko kholne se fayda nahi to station `0` aur value aaj ki sabse badi (`0` agar saare band hain).

Function `reopenStation(n, w, is_open, links)` likho (Python aur C me: `reopen_station`) jo station aur value lautaye.

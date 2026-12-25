Ek city metro me `n` stations aur `m` track links hain. Station `i` par roz `w[i]` riders aate hain. Repair ki wajah se kuch stations band hain, aur train band station par na ruk sakti hai na wahan se guzar sakti hai.

**Zone** open stations ka sabse bada aisa set hai jisme sab links aur open stations se ek doosre tak pahunch sakte hain. Zone ki value uske stations ke riders ka total hai.

City **zyada se zyada ek** band station khol sakti hai. Uske baad city ko sirf sabse badi value wale zone se matlab hai.

**Batao kaunsa station kholein aur wo sabse badi value.** Station tabhi kholo jab jis zone me wo aata hai uski value aaj ki sabse badi value se strictly zyada ho. Agar kai stations se same best value mile to sabse chhota number lo. Agar kisi ko kholne se fayda nahi, to station `0` hai aur value aaj ki sabse badi (`0` agar saare stations band hain).

Function `reopenStation(n, w, is_open, links)` likho (Python aur C me: `reopen_station`) jo station aur value lautaye.

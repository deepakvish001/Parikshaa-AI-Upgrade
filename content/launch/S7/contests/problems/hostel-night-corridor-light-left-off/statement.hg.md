Hostel me raat ho chuki hai. Ground floor `r` rows aur `c` columns wala grid hai. Tum upar-left wale cell se andar aate ho, aur tumhara room neeche-right wala cell hai. Tum sirf **right ya neeche** chalte ho, ek baar me ek cell.

Har cell inme se ek hai:

- `.`: saada tile;
- `#`: locked area, is par pair nahi rakh sakte;
- `S`: switch tile. Is par pair rakhte hi corridor ki light **band ho to on, aur on ho to band** ho jaati hai.

Andar aane se pehle light band hai. Room pahunchne par light on rahi to warden pakad lega. **Room tak ke wo alag paths gino jinme light band rehti hai.** Pehle ya aakhri cell ka switch bhi chalta hai. Ginti modulo `1000000007` do.

Function `darkWays(floor)` likho (Python aur C me: `dark_ways`) jo ye ginti lautaye.

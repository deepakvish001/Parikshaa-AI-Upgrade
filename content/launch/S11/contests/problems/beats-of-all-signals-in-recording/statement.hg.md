Lowercase letters ki string `s` ke **saare alag signals ki beats ka sum nikalo**.

- **Signal** matlab `s` ka koi bhi non-empty substring. Barabar substrings ek hi signal hain.
- Dekho ki signal `s` me kin kin jagahon se shuru hota hai (jagahen overlap kar sakti hain).
- Agar wo do ya zyada jagahon se shuru hota hai, to uski **beat** wo **sabse bada integer `g` hai jisse uski kinhi bhi do starting places ke beech ki distance `g` se divide ho jaaye**.
- Agar wo sirf ek jagah se shuru hota hai, to beat `0` hai.

Function `totalBeat(s)` likho (Python aur C me: `total_beat`) jo ye sum lautaye.

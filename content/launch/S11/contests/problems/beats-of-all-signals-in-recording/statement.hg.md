Ek radio telescope ne planetarium ko ek recording di: lowercase letters ki string `s`. **Signal** matlab `s` ka koi bhi non-empty substring. Barabar substrings ek hi signal hain.

Dekho ki koi signal `s` me kin kin jagahon se shuru hota hai (jagahen overlap kar sakti hain). Agar wo do ya zyada jagahon se shuru hota hai, to uski **beat** wo **sabse bada integer `g` hai jisse uski kinhi bhi do starting places ke beech ki distance divide ho jaaye, yaani har distance `g` ka multiple ho**. Agar wo sirf ek jagah se shuru hota hai, to beat `0` hai.

**`s` ke saare alag signals ki beats ka sum nikalo.**

Function `totalBeat(s)` likho (Python aur C me: `total_beat`) jo ye sum lautaye.

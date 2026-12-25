Ek mine me `n` caves hain, number `1` se `n` tak. Shuru me koi tunnel khuli nahi hai aur kisi cave me gas nahi hai. Phir `q` events ek ke baad ek hote hain:

- `1 a b`: caves `a` aur `b` ke beech ek nayi tunnel khulti hai. Tunnels ko khulne ke order me numbers `1, 2, 3, ...` milte hain.
- `2 i`: tunnel number `i` hamesha ke liye band ho jaati hai. Is event se theek pehle wo khuli hoti hai.
- `3 c g`: cave `c` me strength `g` ka gas leak hota hai. Cave `c` ka meter aur **har** us cave ka meter jahan `c` se is waqt khuli tunnels ke zariye pahunch sakte hain, `g` se badh jaata hai. Leak turant khatm ho jaata hai: baad me khulne wali tunnels is gas ko aage nahi le jaati.
- `4 c`: safety officer cave `c` ka meter padhta hai.

Meter kabhi neeche nahi jaata, tunnel band hone par bhi nahi.

**Har reading ki value print karo.** Saare events kaam shuru hone se pehle pata hain, isliye tum poora input pehle padh sakte ho.

Function `gasReadings(n, events)` likho (Python aur C me: `gas_readings`) jo type `4` ke saare events ki values order me lautaye.

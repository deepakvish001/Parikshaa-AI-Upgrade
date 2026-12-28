School ka paani ka meter apni reading **float32** mein rakhta hai, matlab 32 bits mein rakha number. Isme lagbhag 7 digits aate hain. Python ka aam float **float64** hai: 64 bits, lagbhag 16 digits.

Isliye float32 numbers scale ke nishaan jaise hain, aur ek nishaan se agle ke beech **gap** hota hai. Number bada ho to gap bhi badhta hai: 1 ke paas ye lagbhag 0.0000001 hai, par 20000000 ke paas 2 hai. Har jod ke baad result sabse paas wale nishaan par chala jaata hai (do barabar paas hon to computer ka apna tay rule hai, wo khud ek chun leta hai). Badi reading par chhota step poora gayab ho sakta hai.

**`read_meter(start, step, k)` likho.** Meter pehle `start` litre ko float32 mein rakhta hai. Phir `k` glass bhare jaate hain, aur har ek ke liye `step` litre **float32 mein, ek ke baad ek** judte hain. Teen numbers return karo:

1. `gap`: rakhe hue start se agle bade float32 tak ki doori;
2. `reading`: `k` baar jodne ke baad meter kya dikhata hai;
3. `missing`: asli total `start + k * step`, float64 mein nikala hua, minus `reading`. Meter zyada dikhaye to ye negative hai.

`start` aur `step` Python float hain aur `k` int. Yahan saare asli totals float64 mein bilkul sahi aate hain. Function ke aas paas ka program cases padhta hai aur result print karta hai.

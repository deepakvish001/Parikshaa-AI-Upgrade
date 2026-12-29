Ek float32 reading me `step` ko `k` baar jodo aur batao kitna kho gaya.

float32 numbers ek ruler ke nishaan jaise hain, jinke beech **gap** hota hai. 1 ke paas gap lagbhag 0.0000001 hai, 20000000 ke paas 2 hai. Har jod ke baad jawab sabse paas wale nishaan par chala jaata hai (barabar doori par computer apne fixed rule se ek chunta hai). Isliye badi reading par chhota step gayab ho sakta hai. float32 32 bits ka hai aur lagbhag 7 digits rakhta hai; Python ka aam **float64** 64 bits ka hai, lagbhag 16 digits.

**`read_meter(start, step, k)` likho.** Meter `start` litre ko float32 me rakhta hai. Phir `step` litre `k` baar jude, **float32 me, ek ke baad ek**. `start` aur `step` Python floats hain aur `k` int hai.

**Teen numbers return karo:**

1. `gap`: rakhe hue start se agle bade float32 tak ki doori;
2. `reading`: `k` baar jodne ke baad meter kya dikhata hai;
3. `missing`: sahi total `start + k * step`, float64 me, minus `reading`. Meter zyada dikhaye to ye negative hota hai.

Yahan saare sahi totals float64 me exact hain. Aas paas ka program cases padhta hai aur results print karta hai.

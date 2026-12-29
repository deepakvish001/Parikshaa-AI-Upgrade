Nurses ke night duty circle ke liye class likho, jo ek line ki tarah rakha jaata hai. **Front** wali nurse duty par hai.

**Class `DutyCircle` likho.** `DutyCircle(names)` di hui line se shuru hota hai, front pehle.
- `turn(k)`: agar `k > 0` hai, to ye `k` baar karo: aakhri nurse front par aa jaati hai. Agar `k < 0` hai, to ye `-k` baar karo: front wali nurse peeche chali jaati hai.
- `go_home()`: front wali nurse chali jaati hai. Line me koi na ho to kuch nahi hota.
- `join(name)`: ek nurse peeche khadi hoti hai.
- `front()`: front ka naam return karta hai, ya line khaali ho to `-`.
- `line()`: saare naam list me return karta hai, front pehle.

`k` nurses ki ginti se bahut bada ho sakta hai. Input padhne aur tumhari class ko call karne wala code likha hua hai.

Ek courier office har parcel code ka chhota roop print karta hai. Code `s` me sirf English letters hain, capital aur small.

Code ko left se right padho aur **blocks** me kaato. Block pehle bache hue letter se shuru hota hai. Wo agle letters leta rehta hai jab tak wo **case chhod kar wahi letter** hain (`a` aur `A` ek hi hain), aur **9** letters par ruk jaata hai. Uske baad wala letter naya block shuru karta hai.

`L` length wala block, jiska pehla character `c` hai, aise likha jaata hai:
- `L = 1`: bas `c`
- `L = 2`: `cc` (pehla character do baar)
- `L ≥ 3`: digit `L` aur phir `c`

**Poore code ka chhota roop print karo.** Har block apne pehle character ka case rakhta hai.

Function `shortLabel(s)` likho (Python aur C me: `short_label`) jo chhota roop lautaye.

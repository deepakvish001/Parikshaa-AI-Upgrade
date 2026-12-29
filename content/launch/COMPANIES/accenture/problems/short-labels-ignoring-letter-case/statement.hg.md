English letters ke code ka chhota roop likho, case ko ignore karke same letters ko group karte hue. Code `s` hai.

Left se right padho aur **blocks** me kaato. Block pehle bache hue letter se shuru hota hai. Wo agle letters leta hai jab tak wo **case chhod kar wahi letter** hain (`a` aur `A` ek hi), aur **9** letters par ruk jaata hai. Uske baad wala letter naya block shuru karta hai.

`L` length aur pehle character `c` wala block:
- `L = 1`: bas `c`
- `L = 2`: `cc` (pehla character do baar)
- `L ≥ 3`: digit `L` aur phir `c`

**Poore code ka chhota roop print karo.** Har block apne pehle character ka case rakhta hai.

Function `shortLabel(s)` likho (Python aur C me: `short_label`) jo chhota roop lautaye.

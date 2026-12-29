**Function `makeLog()` likho**, jo freezer ki readings gine. Reading ek JavaScript number hai. Kharab sensor `NaN` deta hai. Reading `-0` matlab "zero se thoda neeche" aur `0` matlab "thoda upar", isliye **`-0` aur `0` do alag readings hain**. Saari `NaN` readings **ek hi** reading hain.

Wo do methods wala object return karta hai:
- `add(x)` reading `x` likhta hai aur batata hai ki yahi reading ab tak kitni baar likhi gayi;
- `kinds()` batata hai ki kitni alag readings likhi gayi hain.

Tumhare function ke aas paas ka program input ke har word ko `Number(word)` se number banata hai, har ek ke liye `add` call karta hai, aur answers ke baad `kinds()` print karta hai.

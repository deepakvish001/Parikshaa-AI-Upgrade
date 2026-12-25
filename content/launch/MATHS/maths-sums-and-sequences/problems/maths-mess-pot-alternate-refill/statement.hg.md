Hostel mess me `v` litre ki handi me sharbat rehta hai. Shuru me handi bhari hai aur usme `x0` percent cheeni hai.

Har subah cook do kaam karta hai:

1. mile hue sharbat me se `b` litre nikalta hai,
2. `b` litre taaza sharbat daalkar achhe se hilata hai.

Taaze sharbat me din 1, 3, 5, ... ko `c1` percent aur din 2, 4, 6, ... ko `c2` percent cheeni hoti hai.

Hilane ke baad handi ka cheeni percent, jo bacha aur jo daala unka **weighted average** hota hai: `((v - b) * old + b * fresh) / v`.

**`t` alag sawaalon me se har ek ke liye batao ki `n` din baad handi me cheeni kitne percent hai.**

Function `sweetness(v, b, x0, c1, c2, n)` likho jo ye percent lautaye.

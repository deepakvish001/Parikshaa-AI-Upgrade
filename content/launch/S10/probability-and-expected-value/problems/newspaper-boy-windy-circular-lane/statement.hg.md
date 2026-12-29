Ring par random walk karte hue har subscriber ke ghar tak pahunchne ke expected minute nikaalo.

Gol gali me `length` ghar `0` se `length − 1` hain. Ghar `x`, `x + 1` ke bagal me hai, aur `length − 1`, `0` ke bagal me.

Akhbaar wala ghar `start` se shuru karta hai. Har minute ek padosi par jaata hai: `p` percent chance se `x + 1` (clockwise) aur `100 − p` percent se `x − 1`. Subscriber ke ghar par pehli baar khade hone par akhbaar deliver hota hai (shuru me bhi). `m` ghar subscribe karte hain.

**Saare subscribers ko akhbaar milne tak ke expected minute modulo `998244353` lautao.** Fraction `P/Q` ko `P · Q⁻¹ mod 998244353` print karo.

Function `deliveryTime(length, start, p, houses)` likho (Python aur C me: `delivery_time`), jahan `houses` subscribers hain.

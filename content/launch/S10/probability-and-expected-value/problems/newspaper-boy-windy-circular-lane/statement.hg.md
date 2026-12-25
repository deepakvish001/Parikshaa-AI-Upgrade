Ek gol gali me `length` ghar hain, number `0` se `length − 1`. Ghar `x`, `x + 1` ke bagal me hai, aur ghar `length − 1`, ghar `0` ke bagal me.

Ek akhbaar wala ladka ghar `start` se shuru karta hai. Har minute wo do padosi gharon me se ek par jaata hai, lekin hawa dhakka deti hai: `x + 1` (clockwise) par `p` percent chance se aur `x − 1` par `100 − p` percent chance se. Kisi subscriber ke ghar par pehli baar khade hote hi paper deliver ho jaata hai (shuruaat par bhi). `m` ghar subscriber hain.

**Saare subscribers ko paper milne tak expected minutes nikaalo**, modulo `998244353`. Fraction `P/Q` ko `P · Q⁻¹ mod 998244353` ki tarah print karte hain.

Function `deliveryTime(length, start, p, houses)` likho (Python aur C me: `delivery_time`), jahan `houses` subscribers ki list hai.

Har bachche ka running total rakho jo **har** din ke baad `0` se `cap` ke beech clip hota hai, aur saare daily values lautao.

$$\text{energy}_{today} = \min(\text{cap}, \max(0, \text{energy}_{yesterday} + \text{change}_{today}))$$

Aaj ka change usme jodo **jo meter kal dikha raha tha**. 0 se kam ho to 0 dikhta hai, `cap` se zyada ho to `cap`. Jo kat gaya wo hamesha ke liye gaya: agla din meter par dikh rahe number se shuru hota hai.

**`energy_table(start, change, cap)` likho.**

- `start` ki shape `(n,)` hai: pehle din se pehle `n` bachchon ke meter.
- `change` ki shape `(T, n)` hai: `T` dino ki ek ek row, har bachche ka ek column.

**Shape `(T, n)` ka array return karo**: row `d` me din `d` ki shaam ko saare meters jo dikhate hain.

`start` ya `change` ko mat badalna: aas paas ka program tumhare call ke baad check karta hai aur badle hon to `inputs changed` print karta hai. Wahi cases padhta hai aur table print karta hai.

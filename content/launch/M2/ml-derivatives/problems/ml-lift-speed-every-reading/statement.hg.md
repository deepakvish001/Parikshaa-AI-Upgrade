Har `h` seconds par li gayi heights se `n` me se har reading par speed lautao.

- **Row ke andar**, jahan reading `i` ke dono taraf padosi hai: pehle wali reading se baad wali tak ki seedhi line ki slope.
- **Pehli aur aakhri reading par:** us end ki sabse paas 3 readings lo. Unse theek ek curve $p(x) = A x^2 + B x + C$ guzarta hai (seedhi line bhi ho sakta hai). End reading par us curve ki exact slope lo.

**`reading_slopes(y, h)` likho.** `y` `n` heights ka 1-D float array hai, `n` kam se kam 3; `h` padosi readings ke beech ka time, 0 se upar float.

**Readings ke order me `n` slopes return karo**, list ya array. `y` ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.

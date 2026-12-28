Hospital ki lift ka sensor har `h` second par height likhta hai. Repair team ko har reading **par** speed chahiye, readings ke beech ki nahi, isliye jitni readings utni speeds honi chahiye.

Reading `i` par slope ke liye unhone do rules tay kiye hain:

- **Row ke andar**, jahan reading `i` ke dono taraf ek padosi hai: us seedhi line ka slope jo pehle wali reading ko baad wali reading se jodti hai.
- **Pehli aur aakhri reading par**, jahan ek padosi nahi hai: us sire ke sabse paas ki teen readings lo. $p(x) = A x^2 + B x + C$ jaisa theek ek curve unse guzarta hai (wo seedhi line bhi ho sakta hai). Is curve ka exact slope usi sire wali reading par lo.

**`reading_slopes(y, h)` likho.** `y` `n` heights ka 1-D float array hai, `n` kam se kam 3 hai, aur `h` paas paas ki do readings ke beech ka time hai, 0 se bada ek float. Readings ke kram mein `n` slopes return karo, list ya array mein. `y` ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.

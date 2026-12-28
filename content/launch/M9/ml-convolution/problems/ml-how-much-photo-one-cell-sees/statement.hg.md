Ek toll camera `n` pixels ki lambi strip se number plate padhta hai. Pixels ke number 0 se shuru hote hain. Strip sliding layers ke ek stack se guzarti hai. Plate galat padhi jaaye to engineers poochte hain: is ek output cell ko kaunse pixels dikh hi sakte the?

Rows aur columns ek jaise chalte hain, isliye hum ek hi side par kaam karte hain. Ek layer `(k, s, p, d)` hai: kernel size, stride, har sire par padding, dilation. `m` cells ke input par wo `floor((m + 2p - d(k-1) - 1) / s) + 1` cells deti hai, aur uska cell $i$ apne input ki ye jagahein padhta hai:

$$i \cdot s - p + d \cdot u, \quad u = 0, 1, \dots, k-1$$

0 se neeche ya `m - 1` se upar ki jagah **padding** hai: khaali zero, jise kuch nahi dikhta.

**`view_of_cells(n, layers, cells)` likho.** `layers` `(L, 4)` shape ka integer array hai, pehli layer pehle, aur `cells` mein aakhri layer ke `q` cell numbers hain. Paanch cheezein return karo:

- `size`: aakhri layer ke baad cells ki ginti.
- `field`: strip ke sire na hote to ek cell ka view, pehle se aakhri pixel tak, kitne pixels chauda hota.
- `jump`: ek cell se agle cell tak view kitne pixels khisakta hai.
- `centre`: bina siron wali strip par cell 0 ke view ka beech. Pixel $j$ jagah $j$ par hai, isliye ye negative ho sakta hai ya .5 par khatam ho sakta hai.
- `box`: `(q, 2)` shape ka array. Har pooche gaye cell ke liye sabse chhota aur sabse bada **asli** pixel jo layers se hokar us tak pahunchta hai. Koi pixel na pahunche to dono `-1`.

Kernel ki values se farq nahi padta: kernel jo bhi jagah padhta hai, wo gini jaati hai.

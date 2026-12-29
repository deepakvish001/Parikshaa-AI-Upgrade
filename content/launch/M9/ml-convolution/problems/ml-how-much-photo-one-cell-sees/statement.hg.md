1-D sliding layers ke stack ka ek output cell kaunse pixels dekh sakta hai, ye nikaalo.

Input strip mein 0 se `n` pixels hain. Layer `(k, s, p, d)` hai: kernel size, stride, har end par padding, dilation. `m` cells par wo `floor((m + 2p - d(k-1) - 1) / s) + 1` cells deti hai, aur uska cell $i$ apne input ki ye jagahein padhta hai

$$i \cdot s - p + d \cdot u, \quad u = 0, 1, \dots, k-1$$

0 se neeche ya `m - 1` se upar ki jagah **padding** hai: wo kuch nahi dekhti.

**`view_of_cells(n, layers, cells)` likho.** `layers` `(L, 4)` integers hai, pehli layer pehle, aur `cells` mein aakhri layer ke `q` cell numbers. Return karo:

- `size`: aakhri layer ke baad cells.
- `field`: strip anant ho to cell ka view pehle se aakhri pixel tak kitne pixels chauda hai.
- `jump`: ek cell se agle tak view kitne pixels khisakta hai.
- `centre`: anant strip par cell 0 ke view ka beech. Pixel $j$ jagah $j$ par hai, to ye negative ho sakta hai ya .5 par khatam.
- `box`: `(q, 2)`: har maange cell ke liye layers ke raaste use pahunchne wala sabse chhota aur bada **asli** pixel, koi na ho to dono `-1`.

Kernel ki values matter nahi karti: kernel jo bhi jagah padhta hai wo gini jaati hai.

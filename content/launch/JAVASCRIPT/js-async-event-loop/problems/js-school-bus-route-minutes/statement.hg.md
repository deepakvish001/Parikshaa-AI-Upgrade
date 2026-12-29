**Async function `ride(bus, route, log)` likho.** `route` mein har stop ke liye ek letter hai, order mein:

- `T`: stop se pehle bus **0 ms ke timer** ka intezaar karti hai.
- `S`: bus sirf ek `await null` se rukti hai.

Har stop `i` (1 se ginti) ke liye wo pehle letter ke hisaab se intezaar karta hai, phir `log(bus + " stop " + i)` likhta hai. Aakhri stop ke baad wo string `bus + " done"` return karta hai, bina kisi aur `await` ke. `T` ke liye aisa promise banao jise 0 ms ka timer resolve kare, aur use ek baar await karo.

Iske aas paas ka program likha hua hai. Wo pehle ek school clock chalu karta hai jo `minute 1` se `minute m` tak likhti hai, har ek ke liye ek timer. Phir wo har bus ke liye `ride` call karta hai bina ruke, `flag down` likhta hai, aur har returned string aate hi likhta hai.

Kai sheds se boriyan ek shed mein le jao, sabke locks pakad kar, bina deadlock ke.

Sheds `1` se `s` tak numbered hain; har ek mein boriyon ki ginti aur apna lock hai. Ek **order** `k` alag sheds mein se har ek se `qty` boriyan ek aur shed mein le jaata hai. Ginti zero se neeche ja sakti hai (shed par udhaar). Kuch orders akele chalte hain, kuch **do ek saath**, do threads par.

**Class `Farm` mein method `static void gather(Shed into, Shed[] from, int qty)` likho.** `Shed` mein `int id()`, `void lock()`, `void unlock()` aur `void add(long sacks)` hain.

- Order ke sheds sirf `lock()` se lock karo, return se pehle sab unlock karo.
- `from` ke har shed se `qty` lo aur total `into` mein jodo, `add` se.
- Order ek hi step hai: `add` ki har call par order ke **har** shed ka lock tumhare thread ke paas ho.
- Do orders ek doosre ko hamesha ke liye block na karein.
- Bina common shed wale orders ek doosre ka wait na karein.

Class `Shed` aur program diye hue hain; niyam toote to message print hota hai.

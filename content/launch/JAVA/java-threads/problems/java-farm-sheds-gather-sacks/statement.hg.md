Ek farm mein sheds `1` se `s` tak numbered hain, har ek mein anaaj ki boriyon ki ginti aur apna lock hai. Ek **order** `k` alag sheds mein se har ek se `qty` boriyan ek aur shed mein le jaata hai. Ginti zero se neeche ja sakti hai: tab shed par boriyan udhaar hain. Kuch orders akele hote hain aur kuch **do ek saath**, do threads par.

**Class `Farm` mein method `static void gather(Shed into, Shed[] from, int qty)` likho.** `Shed` mein `int id()`, `void lock()`, `void unlock()` aur `void add(long sacks)` hain.

- Order ke sheds sirf `lock()` se lock karo, aur return se pehle sab unlock karo.
- `from` ke har shed se `qty` lo aur total `into` mein jodo, `add` se.
- Poora order ek hi step hai: `add` ki har call par order ka **har** shed tumhare thread ke lock mein ho.
- Ek saath chalte do orders ek doosre ko hamesha ke liye kabhi block na karein.
- Jin do orders mein koi shed common nahi, wo ek doosre ka wait na karein.

Class `Shed` aur program likhe hue hain. Koi niyam toote to wo ek message print karta hai.

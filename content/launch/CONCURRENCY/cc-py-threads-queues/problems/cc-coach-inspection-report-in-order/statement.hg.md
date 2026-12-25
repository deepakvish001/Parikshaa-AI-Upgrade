Ek railway station par `k` inspectors ek saath train ke coaches check karte hain. Kuch coaches zyada time lete hain, isliye wo khade hone ke order mein khatam nahi hote.

**`inspect_all(coaches, k, check)` likho.** `coaches` tuples `(number, wear, minutes)` ki list hai. Har entry ke liye `check(coach)` ek baar call karo, `max_workers=k` wale `ThreadPoolExecutor` se: jab tak utne bache hon, `k` checks ek saath chalne chahiye. `check` ek text return karta hai, ya coach ka door jam ho to `ValueError` raise karta hai.

`coaches` ke **order mein** list return karo: `check` ka text, ya jis coach ka check raise kare uske liye `jammed <number>`. Ek hi coach number list mein do baar aa sakta hai.

`check` tab tak return nahi karta jab tak program use na chhode, isliye ek ek karke check karoge to program atak jaayega. Program tumhari list print karta hai.

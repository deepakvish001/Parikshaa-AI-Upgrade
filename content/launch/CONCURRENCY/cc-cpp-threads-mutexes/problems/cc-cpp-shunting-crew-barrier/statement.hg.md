`k` workers ki crew rounds mein kaam karti hai. Har round mein har worker board par apna weight jodta hai, aur phir **jab tak saare `k` na jod dein, koi aage nahi badh sakta**. Har round mein wahi barrier use hota hai.

**Class `CrewBarrier` likho.**

- `CrewBarrier(int k)` `k` workers ka barrier banata hai.
- `bool arrive()` tab tak rokta hai jab tak is round ki `k` calls na aa jaayein, phir sabko lautne deta hai. Har round mein `k` calls mein se theek **ek** `true` deti hai (koi bhi), baaki `false`. Worker agle round ke liye turant `arrive` dobara call kar sakta hai.

Jise `true` mila wo board ka total likhta hai, aur program har round ke liye use print karta hai. Worker jaldi nikle to line `EARLY`; `true` jawab ek na ho to `LEADERS`. Crew hamesha atke to `STUCK`.

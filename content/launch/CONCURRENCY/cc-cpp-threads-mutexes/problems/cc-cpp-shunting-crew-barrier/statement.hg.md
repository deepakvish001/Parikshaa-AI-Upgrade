`k` workers ki shunting crew `r` rounds mein wagons chalati hai. Har round mein har worker pehle apne wagon ka weight round ke board par jodta hai, aur phir **jab tak saare `k` na jod dein, koi aage nahi badh sakta**. Har round mein wahi barrier use hota hai.

**Class `CrewBarrier` likho.**
- `CrewBarrier(int k)` `k` workers ke liye barrier banata hai.
- `bool arrive()` tab tak rokta hai jab tak is round ki `k` calls na aa jaayein, phir sabko return karne deta hai. Har round mein `k` calls mein se theek **ek** `true` return karti hai (koi bhi), baaki `false`. Worker agle round ke liye turant `arrive` dobara call kar sakta hai.

Jise `true` mila wo board ka total likhta hai. Program har round ke liye use print karta hai. Koi worker jaldi nikal jaaye to line `EARLY` hoti hai; `true` jawab ek na ho to `LEADERS`. Crew hamesha ke liye atak jaaye to wo `STUCK` print karta hai.

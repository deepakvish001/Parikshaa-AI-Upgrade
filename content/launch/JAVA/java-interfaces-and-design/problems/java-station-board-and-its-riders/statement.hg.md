Railway station par riders apne phone station board par register karte hain. Jab train announce hoti hai, board har registered rider ko batata hai, **usi order mein jismein wo jude the**. Even number wala rider regular hai aur ruka rehta hai. Odd number wale ko sirf ek message chahiye: sunte hi wo turant board chhod deta hai, jabki board abhi announce kar hi raha hai.

**Class `Board` likho.** Isme chahiye:

- `boolean join(Watcher w)`: `w` ko ant mein register karo. Agar `w` pehle se board par hai, to kuch mat badlo aur `false` return karo.
- `boolean leave(Watcher w)`: `w` ko hatao. Wo board par na ho to `false` return karo.
- `void announce(int train)`: announcement shuru hote waqt board par jo watchers hain, un sab ke liye ek baar `w.hear(this, train)` call karo.
- `int size()`: board par kitne watchers hain.

Riders aur unke aas paas ka program likha hua hai.

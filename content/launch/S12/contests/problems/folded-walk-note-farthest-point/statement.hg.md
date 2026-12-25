Ek ranger jungle walk ka raasta ek chhote note me likhta hai. Walk camp se shuru hoti hai. `N`, `S`, `E` aur `W` ka matlab hai ek step north, south, east ya west.

Note parts ki ek string hai, jo left se right chali jaati hai:

- Ek letter yaani ek step. Letter ke theek pehle number ho to wo utni baar chalta hai: `12E` yaani 12 steps east.
- Group `(...)` ke andar apna ek note hota hai. `(` ke theek pehle number ho to poora group utni baar chala jaata hai: `3(2NE)` yaani `NNENNENNE`.
- Number na ho to letter ya group ek baar chalta hai. Group ke andar group ho sakta hai.

Kisi point ki camp se doori east ya west ke steps plus north ya south ke steps hai: `|x| + |y|`, jahan east `+x` aur north `+y` hai.

**Walk ke kisi bhi moment par camp se sabse badi doori batao, aur wo point bhi jahan walk khatam hoti hai.**

Function `farthest(note)` likho jo teeno numbers lautaye.

**String `note` wali walk me kisi bhi moment par start se sabse badi doori batao, aur wo point bhi jahan walk khatam hoti hai.**

`N`, `S`, `E` aur `W` ka matlab hai ek step north, south, east ya west. Parts left se right chale jaate hain:

- Ek letter yaani ek step. Letter ke theek pehle number ho to wo utni baar chalta hai: `12E` yaani 12 steps east.
- Group `(...)` ke andar apna ek note hota hai. `(` ke theek pehle number ho to poora group utni baar chala jaata hai: `3(2NE)` yaani `NNENNENNE`.
- Number na ho to letter ya group ek baar chalta hai. Group ke andar group ho sakta hai.

Kisi point ki start se doori `|x| + |y|` hai, jahan east `+x` aur north `+y` hai.

Function `farthest(note)` likho jo teeno numbers lautaye.

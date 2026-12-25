Railway telegraph ek lamba tape chhapta hai jisme fields `;` se alag hain. Clerk ginta hai ki har field kis kism ki hai. Jo **pehli** kism fit ho wahi lo:

1. `EMPTY`: ek bhi character nahi.
2. `PIN`: theek 6 digits aur pehla `0` nahi.
3. `NUMBER`: ek ya zyada digits, aage zyada se zyada ek `-`.
4. `STATION`: 2 se 4 letters, sab capital.
5. `WORD`: sirf letters (koi bhi length, koi bhi case).
6. `CODE`: sirf letters aur digits (yahan har ek kam se kam ek).
7. `JUNK`: baaki sab.

**Function `read_tape(tape)` likho.** Wo 8 integers ka tuple return karta hai: `EMPTY`, `PIN`, `NUMBER`, `STATION`, `WORD`, `CODE`, `JUNK` ki ginti, aur phir **saari `NUMBER` fields ka sum** (PINs nahi jodte).

`m` semicolons wale tape mein `m + 1` fields hoti hain.

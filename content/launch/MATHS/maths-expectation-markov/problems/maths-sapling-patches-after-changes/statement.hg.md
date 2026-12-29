Ek line me `n` gaddhe hain, aur gaddha `i` ka beej `p[i]` percent chance se ugta hai, independent. **Patch** lagataar gaddhon ka wo sabse lamba tukda hai jisme sab me beej uga ho: `S` uga hua aur `.` khaali ho, to line `SS.S..SSS` me 3 patches hain. Phir `q` changes aate hain, ek ke baad ek; change `(i, x)` se `p[i]` `x` percent ho jaata hai, aur waisa hi rehta hai.

**Kisi change se pehle aur har change ke baad patches ki expected ginti batao. Har value `10000` se guna karke do;** tab wo hamesha poora number hoti hai. **Expected value** saare outcomes ka chance wala average hai.

Function `patchForecast(n, p, changes)` likho (Python aur C me: `patch_forecast`) jo ye `q + 1` numbers lautaye.

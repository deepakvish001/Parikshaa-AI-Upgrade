Baljit ek seedhi line me `n` gaddhon me beej daalta hai. Gaddha `i` ka beej `p[i]` percent chance se ugta hai, baaki sab gaddhon se independent. **Patch** lagataar gaddhon ka wo sabse lamba tukda hai jisme sab me beej uga ho. Jaise, agar `S` uga hua gaddha hai aur `.` khaali, to line `SS.S..SSS` me 3 patches hain.

Patches ki ginti ki **expected value** saare outcomes par uska average hai, har outcome ko uske chance ke weight ke saath.

Phir Baljit `q` baar beej badalta hai, ek ke baad ek. Change `(i, x)` se `p[i]` `x` percent ho jaata hai, aur waisa hi rehta hai.

**Kisi change se pehle aur har change ke baad patches ki expected ginti batao. Har value `10000` se guna karke do;** tab wo hamesha poora number hoti hai.

Function `patchForecast(n, p, changes)` likho (Python aur C me: `patch_forecast`) jo ye `q + 1` numbers lautaye.

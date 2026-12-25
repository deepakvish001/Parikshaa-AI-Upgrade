Ek ham radio club `k` tarah ki beeps se ek kabhi na khatam hone wala signal bhejta hai, jinhe pehle `k` lowercase letters likhte hain. Club letters ka koi ek non-empty **block** chunta hai, kisi bhi length ka, aur use hamesha dohraata hai.

Sunne walon ke `m` pasandida ya napasand patterns hain. Jab bhi `words[i]` signal me aata hai, club ko `score[i]` points milte hain (negative score ek shikayat hai). Occurrences overlap ho sakte hain aur block ki ek copy se agli me ja sakte hain. List me do baar likha pattern do baar score karta hai.

**Saare blocks me se points per letter ka sabse bada long-run average batao.** Use lowest terms me fraction `p q` ke roop me do, `q > 0` (zero ko `0 1`).

Function `bestAverage(k, words, score)` likho (Python aur C me: `best_average`) jo `p` aur `q` lautaye.

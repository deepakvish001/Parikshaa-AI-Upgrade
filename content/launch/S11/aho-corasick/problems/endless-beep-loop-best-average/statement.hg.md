Ek signal pehle `k` lowercase letters se banta hai. Tum letters ka koi ek non-empty **block** chunte ho, kisi bhi length ka, aur wo hamesha dohraaya jaata hai.

`m` patterns hain. Jab bhi `words[i]` signal me aata hai, `score[i]` points milte hain (negative bhi ho sakte hain). Occurrences overlap ho sakte hain aur block ki ek copy se agli me ja sakte hain. List me do baar likha pattern do baar score karta hai.

**Saare blocks me se points per letter ka sabse bada long-run average batao.** Use lowest terms me fraction `p q` ke roop me do, `q > 0` (zero ko `0 1`).

Function `bestAverage(k, words, score)` likho (Python aur C me: `best_average`) jo `p` aur `q` lautaye.

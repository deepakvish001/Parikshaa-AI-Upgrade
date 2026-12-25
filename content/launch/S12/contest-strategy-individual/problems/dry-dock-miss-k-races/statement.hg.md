Ek sailing league tumhare jahaz ko rating deti hai jo `start` se shuru hoti hai. `n` races hain; race `i` rating ko `delta[i]` se badalti hai, aur har race ke baad rating `low` se `high` ki range me wapas laayi jaati hai: `low` se neeche ho to `low`, `high` se upar ho to `high`.

Tumhare jahaz ko dry dock jaana hai aur **theek `k` lagataar races chhodni hain**. Chhodi hui race kuch nahi badalti. Baaki changes waise hi rehte hain.

**Sabse badi final rating batao, aur uske liye pehli chhodi hui race.** Agar kai choices wahi rating dein to sabse pehli wali lo. Races 1 se number ki gayi hain.

Function `bestFinal(start, low, high, k, delta)` likho (Python aur C me: `best_final`).

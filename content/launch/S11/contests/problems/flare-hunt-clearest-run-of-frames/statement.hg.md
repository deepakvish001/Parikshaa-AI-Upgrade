Ek star ko `n` frames me, time ke order me, naapa gaya. Frame `i` deta hai `a_i`, normal brightness se extra light (negative bhi ho sakti hai), aur `v_i`, noise (positive).

Flare lagataar frames ka ek run hai. `S` uske `a_i` ka sum hai aur `V` uske `v_i` ka sum. Agar `S > 0` hai, to run ka **score** `S² / V` hai. `S ≤ 0` wala run flare nahi hai.

**Kisi bhi flare ka sabse bada score batao, lowest terms me exact fraction `p / q` ke roop me.** Agar kisi run ka `S > 0` nahi, to jawab `0 / 1` hai.

Function `clearestRun(a, v)` likho (Python aur C me: `clearest_run`) jo `p` aur `q` lautaye.

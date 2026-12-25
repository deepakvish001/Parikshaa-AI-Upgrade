Ek rescue team ko gaon `1` se gaon `n` jaldi se jaldi pahunchna hai. Wo paidal chal sakti hai, ya helicopter se ja sakti hai.

**Paidal.** Footpaths dono taraf chalti hain, aur har ek me kuch minute lagte hain.

**Udaan.** Helicopter team ko kisi bhi gaon `u` se kisi bhi doosre gaon `v` le ja sakta hai. `B` tarah ki fittings hain (snow skids, winch waghera), `0` se `B − 1` tak numbered. Gaon `i` ko unme se ek set chahiye, number `need_i` me diya hua: uska bit `b` `1` hai agar wahan utarne ko fitting `b` chahiye.

Har gaon `u` par ek helicopter khada hai, jisme theek wahi fittings lagi hain jo `u` ko chahiye. `v` udne se pehle crew ko **har wo fitting lagani padti hai jo `v` ko chahiye aur `u` ko nahi**; fitting `b` lagane me `p_b` minute lagte hain. Fitting utaarne me time nahi lagta. Udaan khud hamesha `F` minute ki hai.

**Gaon 1 se gaon n tak pahunchne ke sabse kam minute nikalo.** Team kitni bhi baar ud sakti hai aur udaan ko paidal ke saath mila sakti hai.

Function `rescueTime(n, fare, price, need, paths)` likho (Python aur C me: `rescue_time`) jo ye time lautaye. `fare` `F` hai.

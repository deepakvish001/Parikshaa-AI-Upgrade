Ek weather office ko `A` actions mein se ek chunna hai (port ko warning, schools band, kuch nahi). Kal ka mausam `S` states mein se ek hoga. `prior[s]` state `s` ka chance hai, aur `cost[a, s]` batata hai ki state `s` ho to action `a` kitne rupaye ka padta hai.

Action se pehle office tests ke liye paisa de sakta hai, jaise balloon ya ship ko call. Test `q` ka daam `price[q]` rupaye hai aur wo kai readings mein se ek deta hai: `table[q][s, o]` reading `o` ka chance hai jab state `s` ho. Har test zyada se zyada ek baar liya ja sakta hai. State pata ho to alag tests ki readings ek doosre par depend nahi karti.

Bill hai liye gaye tests ke daam plus action ki cost. Office ko sabse chhota **expected** bill chahiye, teen niyamon mein:

- `now`: koi test nahi le sakte.
- `listed`: office pehle tests ki list likhta hai (khaali bhi ho sakti hai), sabka paisa deta hai, sab padhta hai, phir action leta hai.
- `stepwise`: office kabhi bhi ruk kar action le sakta hai, ya ek aur test ka paisa de sakta hai, aur agla test ab tak ki readings dekh kar chun sakta hai.

**`plan_costs(prior, cost, price, table)` likho.** `prior` ki length `S` hai, `cost` `(A, S)` hai, `price` ki length `m` hai, aur `table` `m` arrays ki list hai, jisme `q`-th ka shape `(S, O_q)` hai. Sab floats hain. `now, listed, stepwise` return karo. Ho sakta hai koi test na ho (`m = 0`), aur kuch chances 0 ho sakte hain. Inputs ko mat badalna.

Beam search se gaane ki line poori karo: sirf kuch **open lines** rakho aur poori hui lines ko length ke hisaab se score do.

`table` ki shape `(V, V)` hai. `table[a, b]` shabd `a` ke baad shabd `b` aane ki log chance ka 100 guna hai, poore number tak round, isliye 0 ya usse kam. Line ka **total** uske steps ka sum hai. Har line shabd `start` se shuru hoti hai, aur shabd `end` line band karta hai.

Shuru me ek hi open line hai, khaali, `start` par total 0 ke saath. Phir rounds chalte hain:

1. Har open line ko `V` shabdon me se har ek se aage badhao. Shabd `start` baaki shabdon ki tarah dobara aa sakta hai.
2. In saari nayi lines me se sabse bade totals wali `width` rakho (kam hon to saari). Total barabar ho to wo line pehle jiska pichhla hissa open lines ki list me **pehle** khada tha; phir chhota word number.
3. Rakhi hui lines ko isi order me dekho. `end` par khatam hone wali line **finished** me alag rakh do; usne is round ki `width` jagahon me se ek le li. Baaki, isi order me, nayi open lines hain.
4. Ruk jao agar kul kam se kam `width` lines finished hain, ya koi open line nahi, ya `limit` rounds ho gaye.

$n$ chune hue shabdon wali line (`end` gina jaata hai, `start` nahi) ka final score hai

$$\text{final} = \frac{\text{total}}{n^{\alpha}}$$

**`finish_line(table, start, end, width, limit, alpha)` likho.** Finished lines me sabse bada final score return karo, aur wo line uske chune hue shabdon ki list me (`end` samet). Jab koi line finished nahi ho, tabhi open lines me se isi tarah chuno. `1e-9` se paas wale do final scores barabar maane jaate hain: tab pehle alag rakhi gayi line jeetti hai (open lines me list me pehle wali).

`table` ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.

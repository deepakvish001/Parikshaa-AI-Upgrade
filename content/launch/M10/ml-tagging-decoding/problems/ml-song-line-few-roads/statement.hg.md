Ek chhota model gaon ke band ko gaane ki line poori karne mein madad karta hai, ek shabd ke baad doosra. Har mumkin line aazmana namumkin hai, isliye program ek samay par sirf kuch hi **open lines** rakhta hai.

`table` ka shape `(V, V)` hai. `table[a, b]` us log chance ka 100 guna hai ki shabd `a` ke baad shabd `b` aaye, poore number tak round kiya hua, isliye 0 ya kam hai. Line ka **total** uske steps ka jod hai. Har line shabd `start` se shuru hoti hai, aur shabd `end` line ko band karta hai.

Shuru mein sirf ek open line hai, khaali, jo `start` par khadi hai aur jiska total 0 hai. Phir rounds chalte hain:

1. Har open line ko `V` mein se har shabd se aage badhao. Shabd `start` bhi baaki shabdon ki tarah dobara aa sakta hai.
2. In sab nayi lines mein se sabse bade total wali `width` lines rakho (kam hon to saari). Total barabar ho to wo line pehle jiska pichhla hissa open lines ki list mein **pehle** tha; phir chhota word number.
3. Rakhi hui lines ko isi kram mein dekho. Jo line `end` par khatam hoti hai wo **finished** hokar alag rakh di jaati hai; is round ki `width` jagahon mein se ek usne le li. Baaki, isi kram mein, nayi open lines hain.
4. Ruk jao agar kul milakar kam se kam `width` lines finished hain, ya koi line open nahi, ya `limit` rounds ho gaye.

Jis line mein $n$ chune hue shabd hain, `end` ginkar aur `start` chhod kar, uska final score hai

$$\text{final} = \frac{\text{total}}{n^{\alpha}}$$

**`finish_line(table, start, end, width, limit, alpha)` likho.** Finished lines mein sabse bada final score return karo, aur wo line uske chune hue shabdon ki list ke roop mein (`end` ke saath). Sirf jab koi line finished na ho, tab open lines mein se isi tarah chuno. Do final scores mein `1e-9` se kam farq ho to wo barabar hain: tab pehle alag rakhi gayi line jeetti hai (open lines mein, list mein pehle wali).

`table` ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.

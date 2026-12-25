Ek food delivery app `n` zones me chalta hai, jo `m` two-way roads se jude hain. Road `j` zones `u` aur `v` ko jodti hai aur `len` kilometre lambi hai.

Electric bike ki ek **range** hoti hai: sabse lambi ek road jo wo chala sake. `len` lambai ki road, jitni baar chaaho, chal sakti hai agar range kam se kam `len` ho. Zone `i` me ek spare battery pack rakha hai. Rider jab pehli baar zone `i` me hota hai, wo pack le leta hai aur uski range hamesha ke liye `b[i]` badh jaati hai. Shuru wala zone bhi isme shamil hai. Apne goal tak pahunchne se pehle wo kisi bhi road par, kisi bhi kram me ghoom sakta hai.

`q` orders me se har ek ke liye rider zone `s` se nayi bike aur bina kisi pack ke shuru karta hai, aur khaana zone `t` tak pahunchana hai. **Sabse chhoti shuruaati range batao (poora number, kam se kam 0) jisse wo `t` tak pahunch sake.** Koi bhi range kaafi na ho to `-1` print karo. Orders ek doosre par asar nahi daalte.

Function `minRanges(n, b, roads, queries)` likho (Python aur C me: `min_ranges`) jo har order ka ek number lautaye.

Ek feeder par `n` transformers line me lage hain. Transformer `i` ka temperature `temp[i]` hai, jo ek tay nishaan se naapa gaya hai, isliye negative bhi ho sakta hai.

`q` events hote hain:

- `1 l r x`: `l` se `r` tak ke har transformer ka temperature `x` se badalta hai (`x` negative bhi ho sakta hai).
- `2 l r`: inspector transformer `l` se transformer `r` tak isi kram me chalta hai. Pehle wale ko likhta hai. Uske baad kisi transformer ko tabhi likhta hai jab wo is walk me **ab tak dekhe har transformer se strictly zyada garam** ho. **Wo kitne likhta hai?**

Har walk nayi hai: pichhli walks wo bhool jaata hai.

Function `notedCounts(n, temp, ops)` likho (Python aur C me: `noted_counts`) jo har walk ki ginti lautaye.

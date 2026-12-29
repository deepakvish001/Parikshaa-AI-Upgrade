Ball ko hole par rokne ke liye kam se kam kitni doori ludhakni padegi, batao. Floor `h` rows aur `w` columns ka grid hai. `.` khaali floor hai aur `#` deewar. Grid ke bahar bhi sab deewar hai.

Ball ko upar, neeche, left ya right push kar sakte ho. Push ke baad wo **rukti nahi** jab tak aage wala cell deewar na ho. Tabhi use dobara kisi bhi direction me push kar sakte ho.

Ball cell `(sr, sc)` se shuru hoti hai. Hole cell `(tr, tc)` par hai. Ball usme tabhi girti hai jab wo theek wahan **ruke**. Hole ke upar se nikal jaane par kuch nahi hota.

**Batao ki hole par rukne ke liye ball ko kul kam se kam kitne cells ludhakna padega.** Har wo cell gino jisme ball jaati hai, pushes nahi. Agar wo wahan kabhi ruk hi nahi sakti, to jawab `-1` hai.

Function `fewestRoll(h, w, grid, sr, sc, tr, tc)` likho (Python aur C me: `fewest_roll`). Rows aur columns ki ginti `0` se hoti hai.

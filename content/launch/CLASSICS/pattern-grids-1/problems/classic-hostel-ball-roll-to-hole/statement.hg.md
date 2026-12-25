Hostel ka floor dhula hai, aur uspar Meena ki rubber ball ludhak rahi hai. Floor `h` rows aur `w` columns ka grid hai. `.` khaali floor hai aur `#` deewar hai. Grid ke bahar bhi sab deewar hai.

Meena ball ko upar, neeche, left ya right push kar sakti hai. Push ke baad wo **rukti nahi** jab tak aage wala cell deewar na ho. Tabhi wo use dobara kisi bhi direction me push kar sakti hai.

Ball cell `(sr, sc)` se shuru hoti hai. Cell `(tr, tc)` par ek naali ka chhed hai. Ball usme tabhi girti hai jab wo theek wahan **ruke**. Chhed ke upar se nikal jaane par kuch nahi hota.

**Batao ki chhed par rukne ke liye ball ko kul kam se kam kitne cells ludhakna padega.** Har wo cell gino jisme ball jaati hai, pushes nahi. Agar wo wahan kabhi ruk hi nahi sakti, to jawab `-1` hai.

Function `fewestRoll(h, w, grid, sr, sc, tr, tc)` likho (Python aur C me: `fewest_roll`). Rows aur columns ki ginti `0` se hoti hai.

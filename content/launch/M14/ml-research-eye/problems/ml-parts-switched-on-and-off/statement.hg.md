Lab ne `k` model parts ki **har** on/off setting chalayi. Batao har part asal mein kitna jodta hai.

**`part_effects(on, score)` likho.** `on` 0 aur 1 ka `(2**k, k)`, `score` length `2**k` ke integers; `on` ki row `r` ko `score[r]` mila, rows **kisi bhi order** mein.

Jis setting mein `j` off ho, part `j` ka **gain** sirf `j` on karne ke baad ka score minus pehle ka. To har part ke $2^{k-1}$ gains hain. Har part ke liye:

1. **alone**: baaki sab off ho tab gain;
2. **last**: baaki sab on ho tab gain;
3. **mean**: uske $2^{k-1}$ gains ka seedha average;
4. **share**: sab off se shuru karke parts ek-ek on karo; saare $k!$ orders barabar mumkin. On hote waqt part `j` ka average gain;
5. **both ways**: kam se kam ek gain 0 se upar aur ek 0 se neeche ho to `1`, warna `0`.

**1 se 4 wala float array `(k, 4)`, aur 5 wala length `k` integer array return karo.** Inputs ko mat badalna.

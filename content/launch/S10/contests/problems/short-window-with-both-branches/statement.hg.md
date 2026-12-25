Ek repository me do branches hain, `main` aur `feature`. Tumhare paas `main` ke `n` commits aur `feature` ke `m` commits ke commit times (seconds me) hain. Log unhe **kisi bhi kram me** deta hai, aur kai commits ka time same ho sakta hai.

`L` se `R` tak ke samay me har wo commit aata hai jiske liye `L ≤ time ≤ R`. Uski lambai `R - L` hai.

**Sabse chhoti lambai batao jisme `main` ke kam se kam `x` commits aur `feature` ke kam se kam `y` commits aayen.** Agar aisa koi samay nahi ho sakta, to jawab `-1` hai.

Function `shortestSpan(main, feature, x, y)` likho (Python aur C me: `shortest_span`).

Sharma Sweets kaju katli ko trays me pack karta hai. Ek tray me `r` rows aur `c` columns ke slots hain, aur **har slot me 1 se 9 tak pieces** hote hain.

Kal wali tray chali gayi, par dukaan ki notebook me abhi bhi uske **row totals** (har row ke pieces) aur **column totals** (har column ke pieces) likhe hain. Dukaan ka ladka Ramesh sochta hai ki kitni alag trays ke theek yahi totals ho sakte the.

Do trays alag hain agar kisi slot me pieces ki ginti alag hai.

**Print karo ki kitni trays ke har row total aur har column total theek likhe hue jaise hain.** Agar koi tray fit nahi hoti (jaise, agar row totals aur column totals ka jod ek number nahi), to `0` print karo.

Jaise, row totals `3 4` aur column totals `4 3` wali 2 × 2 tray ye ho sakti hai

```text
1 2        2 1
3 1        2 2
```

aur kuch nahi, to jawab 2 hai.

Ek recursive function `fill(cell)` likho jo slots ko ek-ek karke, row by row, bhare (slot `cell` row `cell / c` aur column `cell % c` me hai, 0 se ginte hue), aur baaki ko bharne ke tareekon ki ginti lautaye.

Tests aise chune gaye hain ki zyada se zyada `2 · 10^5` **adhoori trays** hon: row by row kisi slot tak bhari trays, khaali tray se poori tray tak, jinme har row aur har column ko har khaali slot me 1 se 9 pieces daal kar abhi bhi apne total tak pahunchaya ja sakta hai.

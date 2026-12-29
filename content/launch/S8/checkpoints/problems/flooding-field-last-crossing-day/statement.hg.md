Wo aakhri din nikaalo jab zyada se zyada `w` doobe squares par khade hokar maidan paar ho sakta hai.

Maidan `r` rows aur `c` columns ka grid hai. Row `i`, column `j` wala square din `t[i][j]` par paani me doobta hai aur dooba rehta hai. Yaani din `d` par square **flooded** hai agar `t[i][j] ≤ d`.

- **Left edge** se **right edge** tak jaana hai: pehle column ke kisi bhi square se shuru, aakhri column ke kisi bhi square par khatam.
- Har step upar, neeche, baayein ya daayein hota hai.
- Ek crossing me zyada se zyada `w` flooded squares use ho sakte hain, pehla aur aakhri gin kar.

**Wo aakhri din return karo jis din abhi bhi paar kar sakte ho.** Din 0 se shuru hote hain, aur din 0 par kuch flooded nahi. Agar har din paar kar sakte ho, chahe kitni der ho jaaye, to jawab `-1` hai.

Function `lastDay(t, w)` likho (Python aur C me: `last_day`) jo ye lautaye.

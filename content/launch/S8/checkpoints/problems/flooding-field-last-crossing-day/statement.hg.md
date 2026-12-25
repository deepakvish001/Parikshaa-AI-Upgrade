Ek shehar ka sports ground `r` rows aur `c` columns ka grid hai. Mausam vibhag ne nikaala hai ki row `i`, column `j` wala square din `t[i][j]` par paani me doob jaata hai aur uske baad dooba rehta hai. Yaani din `d` par square **flooded** hai agar `t[i][j] ≤ d`.

Groundsman ko **left edge** se **right edge** tak jaana hai. Wo pehle column ke kisi bhi square se shuru karke aakhri column ke kisi bhi square par khatam kar sakta hai. Har step upar, neeche, baayein ya daayein hota hai. Uske boots ek crossing me zyada se zyada `w` flooded squares par khade hone dete hain, pehla aur aakhri square gin kar.

**Wo aakhri din batao jis din wo abhi bhi paar kar sakta hai.** Din 0 se shuru hote hain, aur din 0 par kuch flooded nahi. Agar wo har din paar kar sakta hai, chahe kitni der ho jaaye, to jawab `-1` hai.

Function `lastDay(t, w)` likho (Python aur C me: `last_day`) jo ye lautaye.

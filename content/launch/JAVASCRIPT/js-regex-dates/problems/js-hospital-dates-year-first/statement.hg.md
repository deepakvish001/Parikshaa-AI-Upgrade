Hospital ke purane notes mein date day/month/year likhi hai, jaise `5/3/2026`. Naye system ko `2026-03-05` chahiye.

Yahan **date** matlab: 1 ya 2 digits (day), `/`, 1 ya 2 digits (month), `/`, theek 4 digits (year). Uske theek pehle aur theek baad wala character digit ya `/` nahi hona chahiye. Isliye `12/5/2026/7` mein koi date nahi hai.

**Function `fixDates(line)` likho** jo line return kare jisme **har** date `yyyy-mm-dd` ban chuki ho, aur day aur month hamesha do digits ke hon. Baaki sab characters waise hi rahein. Day ya month calendar mein hota hai ya nahi, ye check mat karo.

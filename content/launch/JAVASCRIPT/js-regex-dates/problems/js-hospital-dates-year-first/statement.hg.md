**Function `fixDates(line)` likho** jo line return kare jisme **har** day/month/year date (jaise `5/3/2026`, jo `2026-03-05` banti hai) `yyyy-mm-dd` ban chuki ho, aur day aur month hamesha do digits ke hon.

Yahan **date** matlab: 1 ya 2 digits (day), `/`, 1 ya 2 digits (month), `/`, theek 4 digits (year). Uske theek pehle aur theek baad wala character digit ya `/` nahi hona chahiye. Isliye `12/5/2026/7` mein koi date nahi hai.

Baaki sab characters waise hi rahein. Day ya month calendar mein hota hai ya nahi, ye check mat karo.

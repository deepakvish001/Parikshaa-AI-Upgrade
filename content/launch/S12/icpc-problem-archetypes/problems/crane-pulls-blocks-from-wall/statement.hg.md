Yard me concrete blocks ki ek deewar khadi hai, saamne se dekhi gayi. Block `i` layer `h[i]` me hai aur yard ka `l[i]` se `r[i]` tak ka hissa dhakta hai. Layer 1 zameen par hai. Ek layer ke blocks kabhi overlap nahi karte, par unke sire chhoo sakte hain.

Layer `h > 1` ka block layer `h - 1` ke har us block par **tika** hai jiske saath uske overlap ki length 0 se badi hai. Ye common hisse uske **contact parts** hain. Block **stable** hai agar uska kam se kam ek contact part hai aur uska beech ka point `(l + r) / 2` saare contact parts ke sabse baayen aur sabse daayen point ke beech me hai (dono sire chalte hain). Beech ke theek neeche gap ho sakta hai. Layer 1 ke blocks hamesha stable hain.

Shuru me har block stable hai. Phir crane ko ek ke baad ek `q` orders milte hain. Order `b` ka matlab: block `b` ko deewar se utha lo. Uske baad jo block stable nahi hai wo girkar deewar se hat jaata hai, jisse aur blocks gir sakte hain.

**Har order ke liye batao ki kitne blocks girte hain (uthaya gaya block nahi ginte). Agar block `b` pehle hi deewar se ja chuka hai, to `-1` print karo aur kuch nahi badalta.**

Function `pullBlocks(level, left, right, orders)` likho (Python aur C me: `pull_blocks`). Blocks ka numbering 1 se hai.

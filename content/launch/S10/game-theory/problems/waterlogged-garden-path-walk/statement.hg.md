Bagiche ke raaste par tiles `0, 1, ..., n` hain. Gate tile `0` par hai. Kuch tiles paani me doobi hain. Meera aur Kabir ka ek chhaata-marker tile `n` se shuru hota hai, aur dono use baari baari se chalte hain. Pehli baari Meera ki hai.

Ek baari me player marker ko tile `x` se tile `x - d` par le jaata hai, jahan `1 ≤ d ≤ k` aur `x - d ≥ 0`. Marker geeli tiles ke **upar se kood sakta hai**, lekin kisi geeli tile par **ruk nahi sakta**. Jiske paas koi allowed move nahi hota wo haar jaata hai. Dono sabse achha khelte hain.

**Batao ki Meera pehli baari me kitni tiles `d` chale taaki uski jeet pakki ho.** Agar aise kai `d` hon to sabse chhota do. Agar Meera ki jeet pakki nahi ho sakti to `0` do.

Function `shortestWin(n, k, path)` likho (Python aur C me: `shortest_win`). `path[i]` sookhi tile ke liye `.` hai aur geeli tile ke liye `#`.

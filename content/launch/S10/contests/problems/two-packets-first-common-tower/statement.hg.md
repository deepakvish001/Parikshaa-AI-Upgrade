Nikaalo ki towers me chalte do pings pehli baar kab ek hi tower par hote hain.

Har tower `u` ping ko ek tay tower `next[u]` ko deta hai, jo wo khud bhi ho sakta hai. Isme theek 1 second lagta hai.

`q` alag sawaalon me:

- ping `A` second `0` par tower `a` par hai;
- ping `B` second `d` par tower `b` par banta hai;
- uske baad dono har second ek baar chalte hain.

**Har sawaal ke liye wo pehla second batao jab dono maujood hon aur ek hi tower par hon**, ya `-1` agar aisa kabhi nahi hota.

Link par ulti directions me cross karna count nahi hota. Second `d` se pehle ping `B` hai hi nahi.

Function `meetTimes(n, next, queries)` likho (Python aur C me: `meet_times`) jo har sawaal ka jawab lautaye.

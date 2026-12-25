Hostel cricket app player ka ek figure dikhata hai. Purani scorebooks se use nikalna **slow** hai, aur figure kabhi nahi badalta. Toss ke waqt bahut phones ek saath poochhte hain.

**Class `StatsCache` likho**, jo `new StatsCache(slow)` se banti hai, jahan `slow` ek `IntToLongFunction` hai. Uska method `long get(int key)` `slow.applyAsLong(key)` ka jawab deta hai, aur bahut threads use saath call karte hain.

- `slow` har key ke liye **zyada se zyada ek baar** call hota hai, hamesha ke liye, chahe bahut threads ek saath poochhein. Baaki threads usi ek result ka wait karte hain.
- Jab ek key nikal rahi ho, tab **kisi aur key** ki call ko uska wait nahi karna, chahe wo key nayi ho ya pehle se pata.
- Ye **har** do keys ke liye sach ho, numbers kaise bhi dikhte hon.

Class ke aas paas ka program likha hua hai. Har round mein wo saari requests ek saath shuru karta hai, aur uska `slow` tab tak jawab nahi deta jab tak round ki har nayi key par kaam shuru na ho jaaye.

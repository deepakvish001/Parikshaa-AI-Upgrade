Ek bijli board ke `n` poles lines se ek tree me jude hain. Pole `1` substation par hai, aur baaki har pole `i` se ek line pole `parent[i]` tak jaati hai. Har pole par ek smart meter laga hai.

Do poles ki **distance** unke beech ke raaste ki lines ki ginti hai. Meters ke group ka **spread** us group ke do poles ke beech ki sabse badi distance hai. Ek meter wale group ka spread `0` hai.

Ek test ke liye board poles `l, l+1, ..., r` ke meters leta hai (kam se kam do). Use is group ka **theek ek** meter band karna hi hai. Lines waisi hi rehti hain, to signal us pole se hokar ab bhi jaata hai.

**Har test ke liye wo sabse chhota spread nikaalo jo bache hue meters ka ho sakta hai.**

Function `reachAfterOneOff(n, parent, tests)` likho (Python aur C me: `reach_after_one_off`) jo har test ke liye ek number lautaye.

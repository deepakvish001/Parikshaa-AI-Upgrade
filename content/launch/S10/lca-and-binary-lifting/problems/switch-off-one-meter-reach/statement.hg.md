Har test me range se ek meter band karo taaki baaki meters ek doosre ke jitne ho sake paas hon.

`n` poles ek tree me jude hain. Pole `1` substation par hai, aur har doosre pole `i` ki ek line pole `parent[i]` tak hai. Har pole par ek meter hai.

Do poles ki **doori** unke raaste ki lines ki ginti hai. Meters ke group ka **spread** group ke do poles ki sabse badi doori hai. Ek meter ke group ka spread `0`.

Test poles `l, l+1, ..., r` ke meters leta hai (kam se kam do). Group ka **theek ek** meter band karna hai. Lines waisi hi rehti hain, to signal us pole se guzarta hai.

**Bache meters ka sabse chhota possible spread lautao.**

Function `reachAfterOneOff(n, parent, tests)` likho (Python aur C me: `reach_after_one_off`) jo har test ka ek number lautaye.

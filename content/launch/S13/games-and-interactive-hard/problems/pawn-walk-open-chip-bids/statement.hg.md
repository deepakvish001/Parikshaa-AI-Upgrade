Chess club ke farsh par `n` squares bane hain, aur unke beech `m` arrows. Ek pyaada kisi square par khada hai. Asha chahti hai ki wo square `n` tak pahunche. Bunty use rokna chahta hai.

Club me kul `t` chips hain. Kuch Asha ke paas hain aur baaki saare Bunty ke paas. Har round me:

- Asha zor se ek bid `b` bolti hai. Ye `0` se lekar uske paas ke chips ki ginti tak ka poora number hai.
- Bunty maan sakta hai. Tab Asha use `b` chips deti hai, aur **Asha** apni pasand ke arrow par pyaada chalati hai.
- Ya Bunty ek **bada** poora number `c` bolta hai, jo uske paas ke chips se zyada nahi. Tab wo Asha ko `c` chips deta hai, aur **Bunty** apni pasand ke arrow par pyaada chalata hai.

Pyaada square `n` par aate hi Asha jeet jaati hai. Agar pyaada kisi aur square par hai jahan se koi arrow nahi nikalta, to wo haar gayi. Agar game hamesha chalta rahe, to bhi wo haar gayi.

**Har square ke liye chips ki sabse chhoti ginti batao jisse Asha pakka jeet sakti hai jab pyaada wahan se shuru ho.** Agar saare `t` chips ke saath bhi pakka nahi hai, to us square ka jawab `-1` hai.

Function `fewestChips(n, m, t, a, b)` likho (Python aur C me: `fewest_chips`), jahan arrow `i` `a[i]` se `b[i]` tak jaata hai. Ye `n` jawab lautata hai.

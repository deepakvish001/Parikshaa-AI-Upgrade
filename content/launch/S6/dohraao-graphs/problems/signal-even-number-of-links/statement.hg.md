Ek telecom network me `n` towers aur `m` two-way links hain. Link `u v w` par signal bhejne me `w` milliseconds lagte hain. Har link signal ko **ulta** kar deta hai, isliye tower use tabhi padh sakta hai jab signal ne **even number** of links paar kiye hon.

Control room tower `1` par hai. Signal kisi tower ya link se ek se zyada baar guzar sakta hai, aur har baar ginti bhi badhti hai aur time bhi lagta hai.

**Har tower ke liye wo sabse kam time batao jisme tower `1` se padhne layak signal wahan pahunch sake.** Na ho sake to `-1`. Tower `1` apna signal time `0` par padhta hai.

Function `evenDelays(n, links)` likho (Python aur C me: `even_delays`) jo `n` times lautaye.

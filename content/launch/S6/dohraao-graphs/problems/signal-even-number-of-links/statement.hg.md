**Har tower ke liye wo sabse kam time batao jisme tower `1` se padhne layak signal wahan pahunch sake.** Na ho sake to `-1`.

- `n` towers aur `m` two-way links hain. Link `u v w` par signal bhejne me `w` milliseconds lagte hain.
- Har link signal ko **ulta** karta hai, isliye tower use tabhi padh sakta hai jab usne **even number** of links paar kiye hon.
- Signal kisi tower ya link se ek se zyada baar guzar sakta hai; har baar ginti bhi hoti hai aur time bhi lagta hai.
- Tower `1` apna signal time `0` par padhta hai.

`evenDelays(n, links)` likho (Python aur C me: `even_delays`) jo `n` times lautaye.

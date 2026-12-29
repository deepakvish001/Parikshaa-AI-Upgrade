Aisa cache design karo jo bhara hone par sabse kam use hua video hataye, barabari me sabse purane use wala.

App sirf `slots` videos download rakhta hai. Har video ka wo minute yaad rehta hai jahan ruke the, aur wo kitni baar **use** hua.

- `download(video, minute)`: video ko is minute ke saath save karo. Pehle se hai to minute badal do; ye ek aur use hai. Naya hai aur saare `slots` bhare hain, to pehle wo video hatao jiske **sabse kam uses** hain; unme se wo jiska aakhri use **sabse purana** hai. Naya video 1 use se shuru hota hai. Hataaye gaye video ka number lautao, ya kuch na hata ho to `-1`.
- `resume(video)`: video downloaded hai to ye ek aur use hai, aur uska minute lautao. Warna `-1` lautao aur kuch mat badlo.

Hataaya gaya video apni ginti bhool jaata hai. Dobara download ho to 1 se shuru hota hai.

**Class `OfflineShelf` likho**, constructor `OfflineShelf(slots)` aur ye do methods ke saath, har ek O(1) average time me. Python me naam yahi hain (C me `shelf_new` bhi).

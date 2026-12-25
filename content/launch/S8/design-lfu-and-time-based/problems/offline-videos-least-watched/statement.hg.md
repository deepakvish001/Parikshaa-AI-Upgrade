Kabir ka video app offline dekhne ke liye sirf `slots` videos download rakh sakta hai. Har video ka wo minute yaad rehta hai jahan Kabir ruka tha. App ye bhi ginta hai ki har downloaded video kitni baar **use** hua.

- `download(video, minute)`: video ko is minute ke saath save karo. Pehle se hai to minute badal do; ye ek aur use hai. Naya hai aur saare `slots` bhare hain, to pehle wo video hatao jiske **sabse kam uses** hain; unme se wo jiska aakhri use **sabse purana** hai. Naya video 1 use se shuru hota hai. Hataaye gaye video ka number lautao, ya kuch na hata ho to `-1`.
- `resume(video)`: video downloaded hai to ye ek aur use hai, aur uska minute lautao. Warna `-1` lautao aur kuch mat badlo.

Hataaya gaya video apni ginti bhool jaata hai. Dobara download ho to 1 se shuru hota hai.

**Class `OfflineShelf` likho**, constructor `OfflineShelf(slots)` aur ye do methods ke saath, har ek O(1) average time me. Python me bhi naam yahi hain (C me `shelf_new` bhi).

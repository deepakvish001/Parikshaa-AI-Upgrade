Ek cricket ground par ek board **sabse tez ball** dikhata hai. Kai speed guns ek hi pal mein report kar sakti hain, har ek apne thread par.

**Class `SpeedBoard` likho**, `AtomicInteger` se, bina `synchronized` ke.

- `void report(int speed)`: agar `speed` board ki value se badi hai, to board ko wo leni hai. Board ki value **padhne ke baad aur board badalne se pehle** `Gate.pause()` call karo.
- `int fastest()` board ki value return karta hai, kuch report na hua ho to `0`.
- `void reset()` board ko wapas `0` karta hai.

Reports ke kisi bhi group ke baad board par unmein se sabse badi honi chahiye, threads kaise bhi chalein. Class ke aas paas ka program likha hua hai aur wahi calls karta hai; guns ke report karte waqt `reset` kabhi nahi chalta.

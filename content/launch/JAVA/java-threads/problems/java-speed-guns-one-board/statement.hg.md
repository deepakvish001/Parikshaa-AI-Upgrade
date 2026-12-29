**Class `SpeedBoard` likho** jo **sabse tez ball** rakhe, jab kai speed guns ek saath apne apne threads se report karti hain. `AtomicInteger` use karo, bina `synchronized` ke.

- `void report(int speed)`: agar `speed` board ki value se badi hai, to board ko wo leni hai. Board ki value **padhne ke baad aur board badalne se pehle** `Gate.pause()` call karo.
- `int fastest()` board ki value return karta hai, kuch report na hua ho to `0`.
- `void reset()` board ko wapas `0` karta hai.

Reports ke kisi bhi group ke baad board par unmein se sabse badi honi chahiye, threads kaise bhi chalein. Class ke aas paas ka program likha hua hai aur wahi calls karta hai; guns ke report karte waqt `reset` kabhi nahi chalta.

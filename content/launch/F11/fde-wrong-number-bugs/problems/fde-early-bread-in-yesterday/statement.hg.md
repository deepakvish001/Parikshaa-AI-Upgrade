Ek bakery chain ki branches kai deshon mein hain, aur use tumse ek report milti hai: har branch ke bills, din ke hisaab se. Saari branches ke bills ek hi store mein pade hain.

**Customer ne kya dekha.** "Monday ko pehli bread subah paanch baje bikti hai. Tumhari report mein wo paisa Sunday ke neeche hai, jabki bagal wale column mein `05:05` likha hai. Mahine ke beech mein kisi ko pata nahi chalta. Par pehla aur aakhri din hamare tills se kabhi nahi milte, aur pehli subah ke kuch bills to hain hi nahi."

**`daily_report(store, branch, first, last)` ko** aise kaam **karna chahiye**. `branch` ek dict hai:

- `clock`: branch ki deewar ghadi **UTC se kitne minute aage** hai: Kolkata mein 330, Dubai mein 240, pashchim mein zero se neeche. Ye saal bhar wahi rehta hai.
- `day_starts`: deewar ghadi par aadhi raat ke kitne minute baad kaam ka din shuru hota hai. Kuch branches raat do baje tak bechti hain, aur wo bills pichhli shaam ke hote hain.

**Kaam ka din** branch ki deewar ghadi par `day_starts` se shuru hota hai aur agla din shuru hone se theek pehle khatam. Uski date wo hai jis date par wo shuru hota hai.

`store.bills(name, start, end)` ek branch ke wo bills lautata hai jinme `start <= at < end` ho, time ke kram mein. Har ek dict hai jisme `at` aur `paise` hain. `at`, `start` aur `end` text hain, **UTC mein**, jaise `"2026-03-15T23:35:00Z"`.

Ek list return karo jisme date `first` se date `last` tak, dono milakar, har kaam ke din ka ek dict ho, kram se, bina bill wale dinon ka bhi: `day`; `bills`, kitne; `paise`, unka jod; aur `opened`, din ke pehle bill ka time deewar ghadi par, `"HH:MM"` mein, ya `None`.

Program mein `read`, `stamp` aur `wall_time` sahi hain. Program chalta hai. **Galti dhoondo aur `daily_report` ko theek karo.**

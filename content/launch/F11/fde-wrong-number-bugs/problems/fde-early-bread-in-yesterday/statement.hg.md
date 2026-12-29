`daily_report` ki galti dhoondo aur theek karo: wo ek bakery branch ke bills din ke hisaab se deta hai.

**Customer ne kya dekha.** "Monday ko pehli bread subah paanch baje bikti hai. Tumhari report wo paisa Sunday ke neeche rakhti hai, jabki bagal ke column mein `05:05` likha hai. Pehla aur aakhri din hamare tills se kabhi nahi milte, aur pehli subah ke kuch bills hain hi nahi."

**`daily_report(store, branch, first, last)` ko** aise kaam **karna chahiye**. `branch` ek dict hai:

- `clock`: branch ki deewar ghadi **UTC se kitne minute aage** hai: Kolkata mein 330, Dubai mein 240, pashchim mein zero se neeche. Ye saal bhar wahi rehta hai.
- `day_starts`: deewar ghadi par aadhi raat ke kitne minute baad kaam ka din shuru hota hai. Kuch branches raat do baje tak bechti hain.

**Kaam ka din** deewar ghadi par `day_starts` se shuru hota hai aur agla din shuru hone se theek pehle khatam. Uski date wo hai jis par wo shuru hota hai.

`store.bills(name, start, end)` ek branch ke wo bills lautata hai jinme `start <= at < end` ho, time ke kram mein, har ek `at` aur `paise` wala dict. `at`, `start` aur `end` **UTC mein** text hain, jaise `"2026-03-15T23:35:00Z"`.

**Ek list return karo** jisme `first` se `last` tak, dono milakar, har kaam ke din ka ek dict ho, kram se, bina bill wale dinon ka bhi: `day`; `bills`, kitne; `paise`, unka jod; aur `opened`, din ke pehle bill ka time deewar ghadi par, `"HH:MM"` mein, ya `None`.

`read`, `stamp` aur `wall_time` sahi hain.

Ek parcel train `h` halts par rukti hai. Wahi `p` porters, har ek apne thread par, uske saath chalte hain. Har halt par har porter kuch bags load karta hai aur ginti batata hai. Jab tak **sab** is halt ka kaam khatam na karein, koi porter agla halt shuru nahi kar sakta.

**Class `PorterCrew` likho.**

- `PorterCrew(int porters, Note note)`
- `void load(int porter, int bags) throws Exception`: porter `porter` (`1` se `p` tak) ne is halt par `bags` bags load kiye. Call tabhi lautta hai jab saare `p` porters is halt ke liye `load` call kar chuke hon.

Har halt ke liye `note.write(halt, total, busiest)` **theek ek baar** call karo, us halt ke kisi bhi porter ka `load` lautne se pehle:

- `halt` `1, 2, 3, ...` ginta hai
- `total` **sirf is halt** ke bags ka jod hai
- `busiest` is halt mein sabse zyada bags wala porter hai; tie ho to sabse chhota number

`Note` pehle se likha hai: `interface Note { void write(int halt, long total, int busiest); }`. Agar porters atke reh jaayein to program `STUCK` print karta hai.

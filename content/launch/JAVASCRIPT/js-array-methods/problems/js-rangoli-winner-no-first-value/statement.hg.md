Ek colony Diwali par har gali mein rangoli contest karti hai. Har entry ka `name` aur `score` hai; penalty se score **negative** bhi ho sakta hai. Gali ka winner sabse bade score wala hai. Agar kai entries ka wahi score ho, to jo **pehle** aati hai wo jeetti hai. Kisi gali mein koi entry na bhi ho.

**Function `champion(entries)` likho.** Ye winning entry object return karta hai. Bina entries wali gali ke liye ise **`TypeError` throw** karna hai.

`entries` **array nahi hai**. Ye ek sealed register hai jiska ek hi method hai, `entries.reduce(...)`, jo wahi arguments leta hai aur array wale method jaisa chalta hai. Tum ispar loop ya index nahi kar sakte.

Function ke aas paas ka program likha hua hai. Wo winner ka name aur score print karta hai, ya `TypeError` pakadne par `no entry`.

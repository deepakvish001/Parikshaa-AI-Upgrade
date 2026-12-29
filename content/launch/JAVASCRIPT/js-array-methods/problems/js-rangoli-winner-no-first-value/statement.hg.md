**Function `champion(entries)` likho** jo sabse bade `score` wala entry object return kare.

Har entry ka `name` aur `score` hai; penalty se score **negative** bhi ho sakta hai. Agar kai entries ka sabse bada score barabar ho, to jo **pehle** aati hai wo jeetti hai. Entries ki list khaali ho to **`TypeError` throw** karna hai.

`entries` **array nahi hai**. Ye ek sealed register hai jiska ek hi method hai, `entries.reduce(...)`, jo wahi arguments leta hai aur array wale method jaisa chalta hai. Tum ispar loop ya index nahi kar sakte.

Function ke aas paas ka program likha hua hai. Wo winner ka name aur score print karta hai, ya `TypeError` pakadne par `no entry`.

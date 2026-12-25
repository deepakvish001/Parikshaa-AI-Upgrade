Ek cricket coach har innings ko `struct Innings { int runs; int balls; };` mein likhta hai. Ek innings doosri se **kharab** hai jab uske runs kam hon, ya runs barabar hon par balls **zyada** lagi hon. Do innings barabar hain jab runs aur balls dono mil jaayein.

**`Innings` ke liye `operator<` aur `operator==` likho.** Dono do `const Innings&` lete hain aur `bool` return karte hain. `a < b` true hai jab `a`, `b` se kharab ho.

Unke aas paas ka program likha hua hai. Wo ab tak ki best innings rakhta hai, shuru innings 1 se, aur use sirf behtar innings se badalta hai. Har agli innings ke liye wo print karta hai ki wo ab tak ki best ke saamne kaisi hai, aur kya wo innings 1 ke barabar hai.

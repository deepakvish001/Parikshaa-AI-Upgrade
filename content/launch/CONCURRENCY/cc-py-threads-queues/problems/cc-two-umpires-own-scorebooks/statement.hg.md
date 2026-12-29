**Class `Scorebook` likho**, `threading.local` se, taaki har umpire thread ko sirf **apni** likhi balls dikhein:

- `add(runs)` call karne wale thread ke liye ek ball likhta hai.
- `undo()` us thread ki aakhri ball hatata hai, agar ho to.
- `clear()` us thread ki saari balls hatata hai.
- `line()` us thread ke liye `"<balls> <total>"` return karta hai.

Do matches ke do scorebooks hain, aur wo kuch share nahi karte. Umpire ja sakta hai aur naya umpire wahi seat leta hai; thread ka naam wahi rehta hai, par naya wala khaali books se shuru karta hai. Class ke aas paas ka program threads chalata hai.

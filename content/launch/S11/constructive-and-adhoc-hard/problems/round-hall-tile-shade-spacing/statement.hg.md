Ek architect gol hall ka border bana rahi hai. Border `n` jagahon ka ek ring hai. Uske paas shades `1, 2, ..., n` wali `n` tiles hain, har shade ki ek tile, aur har jagah par ek tile lagti hai.

Do jagahon ke beech ki **distance** ring par ek se doosre tak ke steps ki ginti hai, chhote raaste se. Jagah `1` aur `n` padosi hain, distance 1 par.

Agar paas ki do tiles ke shades bhi paas ke hon to floor dhabbedaar dikhta hai. Isliye niyam hai: **agar do jagahon ki distance `a` se kam hai, to unke shades me kam se kam `b` ka fark hona chahiye.**

**Har jagah ke liye aisa shade batao ki niyam bana rahe, ya batao ki ye ho hi nahi sakta.** Koi bhi sahi ring chalega.

Function `shadeRing(n, a, b)` likho (Python aur C me: `shade_ring`) jo jagah `1` se `n` tak ke shades lautaye, ya koi ring sahi na ho to empty list (C me: `NULL`).

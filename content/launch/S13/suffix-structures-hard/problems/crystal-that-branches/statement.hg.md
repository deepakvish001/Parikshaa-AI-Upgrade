Ek laboratory me ek crystal ek seed atom se ugta hai, aur ugte hue usme shaakhayein nikalti hain. Atoms ke number `1` se `n` tak hain. Atom `1` seed hai. Baaki har atom `v` ek purane atom `parent[v]` par ugta hai, aur `parent[v] < v` hai. Ek hi atom par kai atoms ug sakte hain. Atom `v` ka type ek lowercase letter `type[v]` hai.

Atom `v` ki **line** seed se `v` tak ke raaste ke types ki string hai, dono sire shaamil hain. Seed ki line me ek hi letter hai.

Kisi line ka **pattern** ek non-empty string hai jo usme lagataar letters ki tarah aati hai. Alag jagahon par barabar strings ek hi pattern hain.

**Har atom `v` ke liye uski line ke alag patterns gino.** Line ke bahar ke atoms se koi fark nahi padta. Ek hi atom par uge do atoms ka type same ho sakta hai; tab unki lines barabar strings hain.

Function `lineVarieties(n, parent, type)` likho (Python aur C me: `line_varieties`) jo atoms ke kram me `n` counts lautaye.

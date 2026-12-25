Ek metro network me `n` stations hain. Station `1` city centre hai. Baaki har station `i` ka centre ke raaste par ek agla station `parent_i` hai.

Station `i` me ad screens lagane ka kharch `c_i` hai. `m` ad deals hain. Deal `(v, u, p)` tab `p` deti hai jab `v` se centre ki taraf `u` tak ke raaste ke **har** station me screens hon, `v` aur `u` ko milakar. Station `u` hamesha `v` se centre ke raaste par hota hai, aur `u = v` bhi ho sakta hai. Ek station ki screens ka kharch ek hi baar lagta hai aur wo saari deals ke kaam aati hain.

Station `x` ki **branch** me `x` aur wo saare stations hain jinka centre ka raasta `x` se hokar jaata hai. Is branch ka manager sirf branch ke stations me screens laga sakta hai, isliye sirf wahi deals paisa de sakti hain jinke saare stations branch ke andar hain.

**Har station `x` ke liye batao ki uska manager zyada se zyada kitna profit kama sakta hai: poori hui deals ka paisa minus screens ka kharch.** Saare managers alag-alag plan karte hain, har ek ki shuruaat me kahin bhi screens nahi hain.

Function `bestBranches(n, parent, cost, deals)` likho (Python aur C me: `best_branches`) jo `n` profits lautaye.

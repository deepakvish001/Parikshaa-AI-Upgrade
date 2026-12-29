**Har station `x` ke liye uske branch manager ka max profit batao: poori deals ka paisa minus screens ka kharch.** `n` stations ek tree me hain jiska centre `1` hai; har doosre station `i` ka centre ki taraf agla station `parent_i` hai.

Station `i` me screens ka kharch `c_i`. `m` deals hain. Deal `(v, u, p)` tab `p` deti hai jab `v` se `u` tak (dono milakar) **har** station me screens hon. `u`, `v` se centre ke raaste par hai, aur `u = v` bhi ho sakta hai. Station ka kharch ek baar lagta hai aur saari deals ke kaam aata hai.

`x` ki **branch** me `x` aur wo saare stations hain jinka raasta `x` se hokar jaata hai. Manager sirf branch me screens lagata hai, to sirf poori andar wali deals paisa deti hain. Har manager alag plan karta hai, bina screens se shuru.

`bestBranches(n, parent, cost, deals)` likho (Python aur C me: `best_branches`) jo `n` profits lautaye.

Poll se `m` dishes (`1` se `m`) rank karo. `1` se `n` tak ballots kram se aate hain, har ek me student ka number aur 0 se 3 alag dishes, pehli pasand se teesri tak.

Usi student ka naya ballot purane ko **replace** karta hai. 0 dishes wala ballot vote wapas leta hai.

Har dish ke teen numbers: kitne current ballots ne use pehle, doosre, teesre par rakha. **Saari `m` dishes rank karo:** zyada first, phir zyada second, phir zyada third. Teeno barabar hon to jis ne **apne abhi wale teen numbers pehle paaye** wo upar, phir chhota dish number.

Ballot `t` par naye numbers tabhi, jab dish ke teen me se koi number `t` ke baad theek pehle se alag ho. Same pasand dobara bhejne se kuch nahi badalta. Jiske numbers kabhi nahi badle, uska time `0`.

Function `rankDishes(n, m, voters, ballots)` likho (Python aur C me: `rank_dishes`) jo dishes lautaye, best pehle.

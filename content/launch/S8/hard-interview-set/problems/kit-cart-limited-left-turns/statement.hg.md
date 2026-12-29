**Grid par cart ko `S` se `T` tak le jaane ke kam se kam moves batao, ya na pahunch sake to `-1`.**

Grid me `R` rows aur `C` columns hain. Cell khali (`.`), deewar (`#`), start (`S`) ya target (`T`) hota hai.

Shuru me cart chaaron me se kisi bhi direction me dekh sakti hai. Har move me wo pehle mud sakti hai, phir ek cell aage jaati hai:

- **seedha** jaana free hai;
- **right** turn free hai;
- **left** turn `K` left-turn tokens me se ek kharch karta hai.

Wo kabhi ulta nahi mud sakti, grid se bahar ya deewar me nahi ja sakti. Pehli move kisi bhi direction me ho sakti hai aur koi token nahi lagta.

Function `fewestMoves(grid, K)` likho (Python aur C me: `fewest_moves`).

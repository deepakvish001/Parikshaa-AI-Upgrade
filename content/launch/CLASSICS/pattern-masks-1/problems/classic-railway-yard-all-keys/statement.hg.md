Band gates wali grid me saari keys ikatthi karne ke kam se kam steps nikaalo. Grid me `r` rows aur `c` columns hain:

- `.` khaali zameen, `#` deewar;
- `@` jahan se Pintu shuru karta hai;
- chhota letter `a` se `f`: ek chaabi;
- bada letter `A` se `F`: ek band gate.

Ek step me Pintu side wale padosi cell (upar, neeche, left, right) par jaata hai. Chaabi wale cell par khade hote hi wo chaabi utha leta hai aur hamesha rakhta hai. Gate `A` se wo tabhi guzar sakta hai jab uske paas chaabi `a` ho, baaki gates ke liye bhi yahi.

**Kam se kam kitne steps me Pintu ke paas saari chaabiyan hongi, ye batao.** Agar ye namumkin hai, to jawab `-1` hai.

Function `fewestSteps(grid)` likho (Python aur C me: `fewest_steps`).

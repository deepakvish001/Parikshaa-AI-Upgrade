`DAL+DAL=BALL` jaise har letters wale sum ke solutions gino aur sabse chhota print karo.

- Har letter 0 se 9 tak ka ek digit hai, hamesha wahi, aur **alag letters alag digits** hain.
- Do ya zyada letters ka word **0 se shuru nahi** ho sakta; ek letter wala word 0 ho sakta hai.
- Digits rakhne par sum sahi hona chahiye.

Solutions compare karne ke liye letters ke digits **letters ke alphabetical order** me likho; chhoti string chhota solution. `DAL+DAL=BALL` (letters A, B, D, L) me ekmaatra solution 750 + 750 = 1500 se `5170` banta hai.

**Right se column-by-column** solve karo, carry ke saath. `solveColumn(col, k, colSum, carry)` likho (Python aur C me: `solve_column`):

- `col` right se gina jaata hai (0 aakhri column). `k` is column ka agla addend letter, `colSum` yahan handle ho chuke addend digits ka jod, `carry` right wale column se.
- Jis addend letter ka digit hai use bas jodo. Jiska nahi wo 0 se 9 try kare, **used digit kabhi nahi, leading 0 kabhi nahi**.
- **Forced digit:** agar letter column ka aakhri bina digit wala hai, column me aage dobara nahi aata, aur result letter ka digit pehle se hai, to sirf wahi ek digit try karo jo column sahi kare.
- Saare addend letters ko digit mil jaaye to result letter `(colSum + carry) % 10` hona chahiye: match kare, ya free ho aur leading 0 na bane to wahi digit do. Carry `(colSum + carry) / 10` ke saath column `col + 1` par jao.
- Result ke aakhri column ke baad solution tabhi hai jab carry 0 ho.

Result me sabse lambe addend se kam letters hon, ya ek se zyada extra letter, to koi solution nahi.

`solvePuzzle(puzzle)` likho (Python aur C me: `solve_puzzle`) jo columns taiyaar kare, search chalaye aur ginti aur sabse chhoti digit string de.

**Ginti aur sabse chhota solution print karo.** Koi na ho to 0 print karo aur uske liye kuch nahi.

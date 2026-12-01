Chandni Chowk ke Diwali mele me Pinky didi ek puzzle stall chalati hain. Wo board par `DAL+DAL=BALL` jaise letter sums likhti hain, aur jo ek solve kare use jalebi ka dibba milta hai. Letter sum ke rules:

- Har letter 0 se 9 tak ka ek digit hai. Ek hi letter hamesha ek hi digit hai, aur **alag letters alag digits hain**.
- Do ya zyada letters wala word **0 se shuru nahi** ho sakta. Ek letter wala word 0 ho sakta hai.
- Har letter ko uske digit se badalne ke baad, sum sahi hona chahiye.

Pinky didi jaanna chahti hain ki har puzzle kitna mushkil hai. **Har puzzle ke liye uske solutions gino, aur sabse chhota print karo.**

Do solutions ki tulna ke liye, letters ke digits ko **letters ke alphabetical order** me likho. Jis solution ki digit string chhoti hai wahi chhota hai. `DAL+DAL=BALL` ke letters A, B, D, L hain, aur akela solution 750 + 750 = 1500 string `5170` deta hai.

Ise **right se column by column** solve karo, jaise kaagaz par jodte ho, carry ke saath. Recursive function `solveColumn(col, k, colSum, carry)` likho (Python aur C me: `solve_column`):

- `col` column hai, right se gina hua (0 aakhri column hai). `k` is column ka agla addend letter hai. `colSum` is column ke ab tak handle hue addend letters ke digits ka sum hai, aur `carry` uske right wale column se aata hai.
- Jis addend letter ke paas pehle se digit hai use bas joda jaata hai. Bina digit wala addend letter 0 se 9 tak ke digits try karta hai, par **kabhi used digit nahi aur kabhi leading 0 nahi**.
- **Forced digit:** agar letter column ka aakhri bina-digit wala letter hai, column me aage dobara nahi aata, aur column ke result letter ke paas pehle se digit hai, to sirf ek digit column ko sahi bana sakta hai. Sirf wahi digit try karo.
- Jab column ke har addend letter ke paas digit ho, result letter `(colSum + carry) % 10` hona chahiye. Agar uske paas pehle se digit hai, to wo milna chahiye; agar nahi, to use ye digit milta hai jab wo free ho aur leading 0 na ho. Phir carry `(colSum + carry) / 10` ke saath column `col + 1` par jao.
- Result ke aakhri column ke baad, ye solution tabhi hai jab carry 0 ho.

Search se pehle, agar result me sabse lambe addend se kam letters hain, ya ek se zyada letters zyada hain, to koi solution nahi.

`solvePuzzle(puzzle)` likho (Python aur C me: `solve_puzzle`) jo columns taiyaar karta hai aur search chalata hai. Ye solutions ki ginti aur sabse chhoti digit string deta hai.

Agar puzzle ka koi solution nahi, to 0 print karo aur uske liye aur kuch nahi.

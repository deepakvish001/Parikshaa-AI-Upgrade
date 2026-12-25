Ek cricket app mein class `RunRule` hai jismein ek hi naam ke do functions hain. `award(runs)` ek ball ke points deta hai, jo bas `runs` hain. `award(runs, times)` waisi `times` balls ke points deta hai, aur wo `award(runs)` par bana hai.

Powerplay mein `4` ya zyada runs wali ball ke points **double** hote hain.

**Class `PowerplayRule` likho**, jo `RunRule` ka child ho, taaki `PowerplayRule` object par `award(runs)` aur `award(runs, times)` dono call ho sakein aur dono powerplay rule maanein. `RunRule` ke apne answers pehle jaise rahein. Baaki program likha hua hai.

Do scouts, Asha aur Bilal, jungle ka ek hissa paar karte hain jo `R` rows aur `C` columns wala grid hai. `.` cell khaali hai aur `#` cell ghani jhaadi hai jisme koi nahi ja sakta.

Dono `L` length ki rassi se bandhe hain. Har moment unke beech `|row difference| + |column difference| ≤ L` hona chahiye. Rassi jhaadiyon ke upar se khisak jaati hai, isliye sirf ye number matter karta hai.

Ek **step** me dono me se theek ek scout apne cell ke bagal wale khaali cell (upar, neeche, left ya right) me jaata hai. Dono scouts kabhi ek hi cell me nahi ho sakte.

**Sabse kam kitne steps ke baad Asha apne flag par aur Bilal apne flag par ek saath khade honge, ye batao.** Agar aisa kabhi nahi ho sakta, to jawab `-1` hai.

Function `fewestSteps(grid, L, asha, bilal, flagA, flagB)` likho (Python aur C me: `fewest_steps`).

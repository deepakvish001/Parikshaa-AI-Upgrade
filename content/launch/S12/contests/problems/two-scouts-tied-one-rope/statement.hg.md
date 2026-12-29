**Sabse kam kitne steps ke baad Asha apne flag par aur Bilal apne flag par ek saath khade honge, ye batao.** Agar aisa kabhi nahi ho sakta, to jawab `-1` hai.

- Jungle `R` rows aur `C` columns wala grid hai. `.` cell khaali hai aur `#` cell ghani jhaadi hai jisme koi nahi ja sakta.
- Dono `L` length ki rassi se bandhe hain. Har moment `|row difference| + |column difference| ≤ L` hona chahiye.
- Rassi jhaadiyon ke upar se khisak jaati hai, isliye sirf ye number matter karta hai.
- Ek **step** me dono me se theek ek apne cell ke bagal wale khaali cell (upar, neeche, left ya right) me jaata hai.
- Dono kabhi ek hi cell me nahi ho sakte.

Function `fewestSteps(grid, L, asha, bilal, flagA, flagB)` likho (Python aur C me: `fewest_steps`).

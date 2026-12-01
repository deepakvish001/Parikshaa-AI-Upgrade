Rampur Junction ek chhota station hai jisme **ek hi platform** hai. Trains do lines se aati hain: **main line** aur **branch line**. Station master Dubey ji aaj ke arrival minutes ki do lists rakhte hain, har line ki ek. Har list **pehle se sorted** hai, sabse pehle wala pehle.

Main-line train platform ko `a` minute busy rakhti hai. Branch-line train use `b` minute busy rakhti hai. Platform ek baar me ek train leta hai:

- trains platform ko usi kram me use karti hain jisme wo aati hain;
- agar ek main-line train aur ek branch-line train **ek hi minute me aayein, to main-line train pehle jaati hai**; ek hi line ki trains apni list ka kram rakhti hain;
- agar train tab aaye jab platform busy hai, to wo signal par **intezaar** karti hai, aur jis minute platform khaali ho usi minute andar aa jaati hai;
- jo train theek us minute aaye jab platform khaali hota hai, wo intezaar **nahi** karti.

Kisi train ka intezaar ka samay hai wo minute jab wo andar aayi minus wo minute jab wo pahunchi. **Print karo ki kitni trains intezaar karti hain (0 se zyada intezaar), aur saare intezaar ke samay ka jod.**

Jaise, `a = 3`, `b = 2`, main line minutes `1 4 9` par aur branch line `2 4` par: trains is kram me jaati hain: main 1, branch 2, main 4, branch 4, main 9. Wo 1, 4, 6, 9 aur 11 par andar aati hain, to chaar trains intezaar karti hain, 2 + 2 + 5 + 2 = 11 minute.

Ek function `platformWaits(mainTimes, branchTimes, a, b)` likho (Python aur C me: `platform_waits`) jo dono numbers lautaye. Lists sorted hain, to kuch bhi sort karne ki zaroorat nahi: dono lists par ek-ek pointer se chalo, jaise merge sort ka merge step karta hai. Ek list khaali ho sakti hai.

Kul intezaar lagbhag `5 · 10^13` ho sakta hai, to uske liye 64-bit number lo (C++ aur C me `long long`, Java me `long`).

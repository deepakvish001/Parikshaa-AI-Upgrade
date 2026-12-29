Do sorted arrival lists wale ek platform ko simulate karo aur waiting batao.

Main-line train platform `a` minute busy rakhti hai, branch-line train `b` minute. Har arrival list **pehle se sorted** hai.

- Trains aane ke order me platform leti hain.
- **Same minute** me **main line pehle**; ek line ki trains list order me.
- Busy platform par aayi train **wait** karti hai aur khaali hote hi aati hai; theek usi minute aane wali wait nahi karti.

Waiting time = andar aane ka minute minus aane ka minute.

**Kitni trains wait karti hain (0 se zyada) aur kul waiting time print karo.**

Jaise `a = 3`, `b = 2`, main `1 4 9`, branch `2 4`: order main 1, branch 2, main 4, branch 4, main 9, andar 1, 4, 6, 9, 11 par: chaar wait, 2 + 2 + 5 + 2 = 11 minute.

`platformWaits(mainTimes, branchTimes, a, b)` likho (Python aur C me: `platform_waits`). Dono lists par ek-ek pointer se chalo, merge sort ke merge jaise; ek list khaali ho sakti hai. Total `5 · 10^13` tak: 64-bit number use karo (C++ aur C me `long long`, Java me `long`).

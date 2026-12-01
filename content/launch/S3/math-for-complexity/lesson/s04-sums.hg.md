Loop ke andar loop se jod bante hain. 2 jod zyadatar cases sambhal lete hain.

**1 + 2 + 3 + … + n = n(n + 1) / 2.** Jod ko 2 baar likho, ek baar aage se aur ek baar peeche se, aur columns jodo: 1 + n, 2 + (n − 1), 3 + (n − 2), aur aage. Har column n + 1 hai, aur n columns hain, to jod ka double n(n + 1) hai. n = 100 ke liye 100 · 101 / 2 = 5050.

Ye wahi jod hai jo `for i in 0..n−1: for j in i+1..n−1` jaise loop ke peeche hai, jo har pair ek baar dekhta hai. Ye n(n − 1)/2 baar chalta hai: lagbhag **n²/2**, Big-O me phir bhi "n²".

**1 + 2 + 4 + … + 2^k = 2^(k + 1) − 1.** Har power of two apne se chhoti sab powers ke jod se 1 zyada hai: 1 + 2 + 4 = 7 = 8 − 1. To poora jod agli power minus 1 hai. k = 10 ke liye 2048 − 1 = 2047.

Ye jod ek kaam ki baat batata hai: **doubling series me aakhri term hi sabse bhaari hai.** Kul jod sabse badi term ke double se kam hai. Isiliye size double karne wala vector har element ko average me lagbhag 2 baar hi copy karta hai, aur har round n ko aadha karne wale loop ka kaam (n + n/2 + n/4 + …) 2n se kam hai.

> **Note:** n = 10^9 ke liye n(n + 1) / 2 lagbhag 5 · 10^17 hai. Ise 64 bit me nikalo aur divide se pehle multiply karo: n aur n + 1 me se ek even hai, to division exact hai.

**"Mera output sample jaisa hi hona chahiye."** Aisa nahi hai, jab statement kehta hai ki koi bhi valid jawab maana jaata hai. "1..4 ka ek permutation print karo jisme koi number apni jagah par na ho" lo. Sample 4 3 2 1 dikha sakta hai. Tumhara 2 1 4 3 bhi sahi hai, aur 2 3 4 1 bhi. Judge tumhara text sample se compare nahi karta. Ek checker program tumhara output padhta hai aur property test karta hai, waise hi jaise is lesson me tumhare likhe checkers.

Ye galat-fehmi 2 tarah se time khaati hai:

- **Tum sample ki construction ke peeche bhaagte ho.** Setter ka jawab kisi mushkil tareeke se aaya ho sakta hai, ya bas ek brute force se. Learners use dobara banane ki koshish karte hain, fail hote hain, aur sochte hain ki unka apna simple jawab galat hai. Sample ko ye check karne ke liye use karo ki tum property samajhte ho, target ki tarah nahi.
- **Output alag hone par tum ghabra jaate ho.** Kai learners apne sample run me alag line dekhte hain aur sahi solution kabhi submit nahi karte. Iski jagah apne output par apna checker chalao. Agar wo haan kahe, submit karo.

Output ko theek match kab karna hai? Jab jawab unique ho: ek ginti, ek YES ya NO, ya aisi construction jiska rule 1 jawab chunta hai, jaise "dictionary order me sabse chhota" ya "jiska maximum sabse chhota ho". Statement me ye shabd dhoondho. Is lesson ka hands-on task aisa hi hai. Wo dictionary order me sabse chhoti line maangta hai, to theek 1 sahi output hai, aur tests use theek compare karte hain.

Ulti galti bhi utni hi asli hai: **"koi bhi jawab maana jaata hai, to format matter nahi karta."** Checker phir bhi tokens padhta hai. Theek n numbers print karo, wahi -1 jo statement maangta hai ("NO" ya "impossible" nahi), aur array se pehle YES agar statement chahta hai. Ek extra number, ek ghata hua number ya range ke bahar ki value Wrong Answer hai, property kitni bhi achhi ho.

1 aur trap: samples chhote hote hain. Jo construction n = 3 aur n = 4 ke liye sahi tarah ka jawab print karti hai, wo n = 1, odd n, ya sabse bade n ke liye phir bhi fail ho sakti hai. Samples tumhari construction test nahi karte; tumhara stress loop karta hai.

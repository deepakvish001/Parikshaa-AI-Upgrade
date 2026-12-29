## Samasya

**Period ka har fine gino, aakhri din kisi bhi waqt bhare gaye fines bhi.**

## Samasya samjho

Report kabhi zyada nahi hoti, hamesha kam hoti hai. Matlab rows kho rahi hain, aur hamesha ek hi tarah ki. 1 branch ki khoyi hui receipts likho to dikh jaata hai: sab 30 November ki hain.

`BETWEEN '2026-11-01' AND '2026-11-30'` text ko compare karta hai. `'2026-11-30 17:42:10'` ke pehle 10 characters wahi hain aur phir woh aage chalta hai, isliye woh upar wale sire se **bada** hai. Report ka aakhri din apne pehle hi pal mein khatam ho jaata hai.

> **Note:** 30 mein se 1 din lagbhag 3% paisa hai. Itni si galti laparwah clerk jaisi lagti hai, aur log mahinon tak ek doosre ko dosh dete rehte hain.

## Hal tak pahuncho

**Kyun ye example?** Sample 1 mein CIVIL ki aakhri din par 2 receipts hain aur dono kho jaati hain. RIVER ki us din koi nahi, isliye uski line hamesha sahi thi.

Pehla khayal hai aakhri din mein `' 23:59:59'` jodna. Naye counter ke saath try karo: `T` space ke baad aata hai, isliye `'2026-11-30T08:00:00'` ab bhi bahar hai.

Sawaal ko ulat do. Period **agla din shuru hone se pehle** khatam hota hai, aur `< '2026-12-01'` 30 November ki har form ke liye true hai. Khud `'2026-12-01'` ke liye false hai, isliye `<` chahiye, `<=` nahi.

## Code likho

Pehla tab khula sira leta hai. Doosra time kaat kar `BETWEEN` hi rakhta hai; padhne mein aasaan hai, par `PAID_AT` ka index phir madad nahi kar sakta.

[[code-tabs]]

## Jaancho aur seekho

Agle din ki bina time wali receipt, 1 din ki report, aur 31 December try karo.

**Time complexity:** `N` receipts ke liye `O(N log N)`: ek scan, phir grouping.

**Farida ko batao ki aur kaunse mahine galat the: sabhi.** Purani reports bhi dobara chalani hongi, sirf yeh wali nahi.

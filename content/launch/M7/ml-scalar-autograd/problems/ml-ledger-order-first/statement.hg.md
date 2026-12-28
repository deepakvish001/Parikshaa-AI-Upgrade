Relay race mein runner tabhi daud sakta hai jab use baton dene wale saare runners pahunch chuke hon. Hamare engine ki entries par bhi yahi rule hai: slopes peeche tabhi sahi bheje ja sakte hain jab entries ek list mein aise khadi hon ki **har parent apne child se pehle** ho.

`Entry` ek number hai jo `parents` ka tuple rakhta hai: wo entries jinse wo bana (ek, do, ya leaf ke liye koi nahi). Ek hi entry kai doosron ki parent ho sakti hai, aur ek tuple mein do baar bhi aa sakti hai.

**`ledger_order(root)` likho.** Ye ek list return karta hai jisme `root` se `parents` ke raaste pahunchne wali har entry hai, `root` bhi, har ek theek ek baar, is tay kram mein. Kisi entry ko **visit** karne ka matlab:

1. Agar wo pehle visit ho chuki hai, to kuch mat karo.
2. Warna uske parents ko ek ke baad ek visit karo, left se right.
3. Phir khud us entry ko list ke ant mein likho.

Jawab `root` ko visit karne ke baad ki list hai. Tape ki jin entries par `root` nirbhar nahi hai, wo bahar rehti hain. Parents ki chain 50000 entries lambi ho sakti hai.

Function ke aas paas ka program ek **tape** (har line par ek operation, ginti 0 se) se entries banata hai aur tumhari list ke line numbers print karta hai. Kram andar ke numbers par nirbhar nahi karta, isliye tape unhe chhod deti hai aur har `value` `0.0` hai.

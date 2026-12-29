Computation graph ki har entry ko aise list karo ki **har parent apne child se pehle** aaye.

`Entry` mein `parents` naam ka tuple hai: wo entries jinse wo bana (ek, do, ya leaf ke liye koi nahi). Ek hi entry kai entries ki parent ho sakti hai, aur ek tuple mein do baar bhi aa sakti hai.

**`ledger_order(root)` likho.** Ek list return karo jisme `root` se `parents` ke raaste pahunchi ja sakne wali har entry ho, `root` samet, har ek theek ek baar, isi fixed order mein. Entry ko **visit** karne ka matlab:

1. Pehle visit ho chuki hai to kuch mat karo.
2. Warna uske parents ko ek ek karke visit karo, left se right.
3. Phir entry ko list ke end mein likho.

Jawab `root` visit karne ke baad ki list hai. Jin entries par `root` depend nahi karta, wo bahar rehti hain. Parents ki chain 50000 entries lambi ho sakti hai.

Tumhare function ke aas paas ka program **tape** se entries banata hai (har line par ek operation, 0 se numbered) aur tumhari list ke line numbers print karta hai. Order andar ke numbers par depend nahi karta, isliye tape unhe chhod deti hai aur har `value` `0.0` hai.
